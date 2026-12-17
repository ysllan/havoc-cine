#include "havoc_cine_driver.h"

static Float32 gHavocCineRingStorage[kHavocCineRingSamples];

HavocCineDriverState gHavocCine = {
    .lock = PTHREAD_MUTEX_INITIALIZER,
    .ioLock = PTHREAD_MUTEX_INITIALIZER,
    .refCount = 1,
    .host = NULL,
    .sampleRate = 48000.0,
    .ioRunning = 0,
    .inputActive = true,
    .outputActive = true,
    .hostTicksPerFrame = 0.0,
    .anchorSampleTime = 0.0,
    .anchorHostTime = 0,
    .timelineSeed = 1,
    .ring = gHavocCineRingStorage,
};

static HRESULT havoc_cine_query_interface(void *driver, REFIID uuid, LPVOID *outInterface);
static ULONG havoc_cine_add_ref(void *driver);
static ULONG havoc_cine_release(void *driver);
static OSStatus havoc_cine_initialize(AudioServerPlugInDriverRef driver, AudioServerPlugInHostRef host);
static OSStatus havoc_cine_create_device(AudioServerPlugInDriverRef driver, CFDictionaryRef description,
                                     const AudioServerPlugInClientInfo *client,
                                     AudioObjectID *outDevice);
static OSStatus havoc_cine_destroy_device(AudioServerPlugInDriverRef driver, AudioObjectID device);
static OSStatus havoc_cine_add_client(AudioServerPlugInDriverRef driver, AudioObjectID device,
                                  const AudioServerPlugInClientInfo *client);
static OSStatus havoc_cine_remove_client(AudioServerPlugInDriverRef driver, AudioObjectID device,
                                     const AudioServerPlugInClientInfo *client);
static OSStatus havoc_cine_perform_config_change(AudioServerPlugInDriverRef driver, AudioObjectID device,
                                             UInt64 action, void *info);
static OSStatus havoc_cine_abort_config_change(AudioServerPlugInDriverRef driver, AudioObjectID device,
                                           UInt64 action, void *info);
static Boolean havoc_cine_has_property(AudioServerPlugInDriverRef driver, AudioObjectID object,
                                   pid_t client, const AudioObjectPropertyAddress *address);
static OSStatus havoc_cine_is_settable(AudioServerPlugInDriverRef driver, AudioObjectID object,
                                   pid_t client, const AudioObjectPropertyAddress *address,
                                   Boolean *outSettable);
static OSStatus havoc_cine_get_size(AudioServerPlugInDriverRef driver, AudioObjectID object,
                                pid_t client, const AudioObjectPropertyAddress *address,
                                UInt32 qualifierSize, const void *qualifier, UInt32 *outSize);
static OSStatus havoc_cine_get_data(AudioServerPlugInDriverRef driver, AudioObjectID object,
                                pid_t client, const AudioObjectPropertyAddress *address,
                                UInt32 qualifierSize, const void *qualifier, UInt32 dataSize,
                                UInt32 *outSize, void *outData);
static OSStatus havoc_cine_set_data(AudioServerPlugInDriverRef driver, AudioObjectID object,
                                pid_t client, const AudioObjectPropertyAddress *address,
                                UInt32 qualifierSize, const void *qualifier, UInt32 dataSize,
                                const void *data);

static AudioServerPlugInDriverInterface gHavocCineInterface = {
    NULL,
    havoc_cine_query_interface,
    havoc_cine_add_ref,
    havoc_cine_release,
    havoc_cine_initialize,
    havoc_cine_create_device,
    havoc_cine_destroy_device,
    havoc_cine_add_client,
    havoc_cine_remove_client,
    havoc_cine_perform_config_change,
    havoc_cine_abort_config_change,
    havoc_cine_has_property,
    havoc_cine_is_settable,
    havoc_cine_get_size,
    havoc_cine_get_data,
    havoc_cine_set_data,
    havoc_cine_start_io,
    havoc_cine_stop_io,
    havoc_cine_zero_timestamp,
    havoc_cine_will_do_io,
    havoc_cine_begin_io,
    havoc_cine_do_io,
    havoc_cine_end_io,
};

static AudioServerPlugInDriverInterface *gHavocCineInterfacePtr = &gHavocCineInterface;
static AudioServerPlugInDriverRef gHavocCineDriverRef = &gHavocCineInterfacePtr;

void havoc_cine_silence_ring(void)
{
    memset(gHavocCineRingStorage, 0, sizeof(gHavocCineRingStorage));
}

static HRESULT havoc_cine_query_interface(void *driver, REFIID uuid, LPVOID *outInterface)
{
    if (driver != gHavocCineDriverRef || outInterface == NULL) {
        return (HRESULT)kAudioHardwareBadObjectError;
    }
    CFUUIDRef requested = CFUUIDCreateFromUUIDBytes(NULL, uuid);
    if (requested == NULL) {
        return (HRESULT)kAudioHardwareIllegalOperationError;
    }
    Boolean wanted = CFEqual(requested, IUnknownUUID) ||
                     CFEqual(requested, kAudioServerPlugInDriverInterfaceUUID);
    CFRelease(requested);
    if (!wanted) {
        return E_NOINTERFACE;
    }
    pthread_mutex_lock(&gHavocCine.lock);
    gHavocCine.refCount += 1;
    pthread_mutex_unlock(&gHavocCine.lock);
    *outInterface = gHavocCineDriverRef;
    return S_OK;
}

static ULONG havoc_cine_add_ref(void *driver)
{
    if (driver != gHavocCineDriverRef) {
        return 0;
    }
    pthread_mutex_lock(&gHavocCine.lock);
    if (gHavocCine.refCount < UINT32_MAX) {
        gHavocCine.refCount += 1;
    }
    ULONG count = gHavocCine.refCount;
    pthread_mutex_unlock(&gHavocCine.lock);
    return count;
}

static ULONG havoc_cine_release(void *driver)
{
    if (driver != gHavocCineDriverRef) {
        return 0;
    }
    pthread_mutex_lock(&gHavocCine.lock);
    if (gHavocCine.refCount > 0) {
        gHavocCine.refCount -= 1;
    }
    ULONG count = gHavocCine.refCount;
    pthread_mutex_unlock(&gHavocCine.lock);
    return count;
}

static OSStatus havoc_cine_initialize(AudioServerPlugInDriverRef driver, AudioServerPlugInHostRef host)
{
    if (driver != gHavocCineDriverRef) {
        return kAudioHardwareBadObjectError;
    }
    pthread_mutex_lock(&gHavocCine.lock);
    gHavocCine.host = host;
    Float64 rate = gHavocCine.sampleRate;
    pthread_mutex_unlock(&gHavocCine.lock);

    pthread_mutex_lock(&gHavocCine.ioLock);
    gHavocCine.hostTicksPerFrame = havoc_cine_host_ticks_per_frame(rate);
    pthread_mutex_unlock(&gHavocCine.ioLock);

    havoc_cine_silence_ring();
    return kAudioHardwareNoError;
}

static OSStatus havoc_cine_create_device(AudioServerPlugInDriverRef driver, CFDictionaryRef description,
                                     const AudioServerPlugInClientInfo *client,
                                     AudioObjectID *outDevice)
{
    (void)driver;
    (void)description;
    (void)client;
    (void)outDevice;
    return kAudioHardwareUnsupportedOperationError;
}

static OSStatus havoc_cine_destroy_device(AudioServerPlugInDriverRef driver, AudioObjectID device)
{
    (void)driver;
    (void)device;
    return kAudioHardwareUnsupportedOperationError;
}

static OSStatus havoc_cine_add_client(AudioServerPlugInDriverRef driver, AudioObjectID device,
                                  const AudioServerPlugInClientInfo *client)
{
    (void)client;
    if (driver != gHavocCineDriverRef) {
        return kAudioHardwareBadObjectError;
    }
    if (device != kHavocCineDeviceObjectID) {
        return kAudioHardwareBadObjectError;
    }
    return kAudioHardwareNoError;
}

static OSStatus havoc_cine_remove_client(AudioServerPlugInDriverRef driver, AudioObjectID device,
                                     const AudioServerPlugInClientInfo *client)
{
    (void)client;
    if (driver != gHavocCineDriverRef) {
        return kAudioHardwareBadObjectError;
    }
    if (device != kHavocCineDeviceObjectID) {
        return kAudioHardwareBadObjectError;
    }
    return kAudioHardwareNoError;
}

static OSStatus havoc_cine_perform_config_change(AudioServerPlugInDriverRef driver, AudioObjectID device,
                                             UInt64 action, void *info)
{
    (void)info;
    if (driver != gHavocCineDriverRef) {
        return kAudioHardwareBadObjectError;
    }
    if (device != kHavocCineDeviceObjectID) {
        return kAudioHardwareBadObjectError;
    }
    Float64 rate = (Float64)action;
    if (!havoc_cine_rate_supported(rate)) {
        return kAudioHardwareIllegalOperationError;
    }
    pthread_mutex_lock(&gHavocCine.lock);
    gHavocCine.sampleRate = rate;
    pthread_mutex_unlock(&gHavocCine.lock);

    pthread_mutex_lock(&gHavocCine.ioLock);
    gHavocCine.hostTicksPerFrame = havoc_cine_host_ticks_per_frame(rate);
    gHavocCine.anchorSampleTime = 0.0;
    gHavocCine.anchorHostTime = mach_absolute_time();
    gHavocCine.timelineSeed += 1;
    pthread_mutex_unlock(&gHavocCine.ioLock);

    havoc_cine_silence_ring();
    return kAudioHardwareNoError;
}

static OSStatus havoc_cine_abort_config_change(AudioServerPlugInDriverRef driver, AudioObjectID device,
                                           UInt64 action, void *info)
{
    (void)action;
    (void)info;
    if (driver != gHavocCineDriverRef) {
        return kAudioHardwareBadObjectError;
    }
    if (device != kHavocCineDeviceObjectID) {
        return kAudioHardwareBadObjectError;
    }
    return kAudioHardwareNoError;
}

static Boolean havoc_cine_has_property(AudioServerPlugInDriverRef driver, AudioObjectID object,
                                   pid_t client, const AudioObjectPropertyAddress *address)
{
    (void)client;
    if (driver != gHavocCineDriverRef || address == NULL) {
        return false;
    }
    switch (object) {
    case kHavocCinePlugInObjectID:
        return havoc_cine_plugin_has(address);
    case kHavocCineDeviceObjectID:
        return havoc_cine_device_has(address);
    case kHavocCineInputStreamID:
    case kHavocCineOutputStreamID:
        return havoc_cine_stream_has(object, address);
    default:
        return false;
    }
}

static OSStatus havoc_cine_is_settable(AudioServerPlugInDriverRef driver, AudioObjectID object,
                                   pid_t client, const AudioObjectPropertyAddress *address,
                                   Boolean *outSettable)
{
    (void)client;
    if (driver != gHavocCineDriverRef || address == NULL || outSettable == NULL) {
        return kAudioHardwareIllegalOperationError;
    }
    switch (object) {
    case kHavocCinePlugInObjectID:
        return havoc_cine_plugin_settable(address, outSettable);
    case kHavocCineDeviceObjectID:
        return havoc_cine_device_settable(address, outSettable);
    case kHavocCineInputStreamID:
    case kHavocCineOutputStreamID:
        return havoc_cine_stream_settable(object, address, outSettable);
    default:
        return kAudioHardwareBadObjectError;
    }
}

static OSStatus havoc_cine_get_size(AudioServerPlugInDriverRef driver, AudioObjectID object,
                                pid_t client, const AudioObjectPropertyAddress *address,
                                UInt32 qualifierSize, const void *qualifier, UInt32 *outSize)
{
    (void)client;
    (void)qualifierSize;
    (void)qualifier;
    if (driver != gHavocCineDriverRef || address == NULL || outSize == NULL) {
        return kAudioHardwareIllegalOperationError;
    }
    switch (object) {
    case kHavocCinePlugInObjectID:
        return havoc_cine_plugin_size(address, outSize);
    case kHavocCineDeviceObjectID:
        return havoc_cine_device_size(address, outSize);
    case kHavocCineInputStreamID:
    case kHavocCineOutputStreamID:
        return havoc_cine_stream_size(object, address, outSize);
    default:
        return kAudioHardwareBadObjectError;
    }
}

static OSStatus havoc_cine_get_data(AudioServerPlugInDriverRef driver, AudioObjectID object,
                                pid_t client, const AudioObjectPropertyAddress *address,
                                UInt32 qualifierSize, const void *qualifier, UInt32 dataSize,
                                UInt32 *outSize, void *outData)
{
    (void)client;
    if (driver != gHavocCineDriverRef || address == NULL || outSize == NULL || outData == NULL) {
        return kAudioHardwareIllegalOperationError;
    }
    switch (object) {
    case kHavocCinePlugInObjectID:
        return havoc_cine_plugin_get(address, qualifierSize, qualifier, dataSize, outSize, outData);
    case kHavocCineDeviceObjectID:
        return havoc_cine_device_get(address, dataSize, outSize, outData);
    case kHavocCineInputStreamID:
    case kHavocCineOutputStreamID:
        return havoc_cine_stream_get(object, address, dataSize, outSize, outData);
    default:
        return kAudioHardwareBadObjectError;
    }
}

static OSStatus havoc_cine_set_data(AudioServerPlugInDriverRef driver, AudioObjectID object,
                                pid_t client, const AudioObjectPropertyAddress *address,
                                UInt32 qualifierSize, const void *qualifier, UInt32 dataSize,
                                const void *data)
{
    (void)client;
    (void)qualifierSize;
    (void)qualifier;
    if (driver != gHavocCineDriverRef || address == NULL || data == NULL) {
        return kAudioHardwareIllegalOperationError;
    }
    switch (object) {
    case kHavocCineDeviceObjectID:
        return havoc_cine_device_set(address, dataSize, data);
    case kHavocCineInputStreamID:
    case kHavocCineOutputStreamID:
        return havoc_cine_stream_set(object, address, dataSize, data);
    case kHavocCinePlugInObjectID:
        return kAudioHardwareUnknownPropertyError;
    default:
        return kAudioHardwareBadObjectError;
    }
}

__attribute__((visibility("default"))) void *HavocCineVirtualMicCreate(CFAllocatorRef allocator,
                                                                   CFUUIDRef requestedTypeUUID);

void *HavocCineVirtualMicCreate(CFAllocatorRef allocator, CFUUIDRef requestedTypeUUID)
{
    (void)allocator;
    if (requestedTypeUUID == NULL) {
        return NULL;
    }
    if (!CFEqual(requestedTypeUUID, kAudioServerPlugInTypeUUID)) {
        return NULL;
    }
    return gHavocCineDriverRef;
}
