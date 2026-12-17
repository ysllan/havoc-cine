#ifndef HAVOC_CINE_DRIVER_H
#define HAVOC_CINE_DRIVER_H

#include <CoreAudio/AudioServerPlugIn.h>
#include <CoreFoundation/CoreFoundation.h>
#include <mach/mach_time.h>
#include <pthread.h>
#include <stdbool.h>
#include <stdint.h>
#include <string.h>

#ifndef kAudioObjectPropertyElementMain
#define kAudioObjectPropertyElementMain kAudioObjectPropertyElementMaster
#endif

#define kHavocCinePlugInObjectID ((AudioObjectID)kAudioObjectPlugInObject)
#define kHavocCineDeviceObjectID ((AudioObjectID)2)
#define kHavocCineInputStreamID ((AudioObjectID)3)
#define kHavocCineOutputStreamID ((AudioObjectID)4)

#define kHavocCineChannels ((UInt32)2)
#define kHavocCineBitsPerChannel ((UInt32)32)
#define kHavocCineBytesPerFrame ((UInt32)(kHavocCineChannels * sizeof(Float32)))
#define kHavocCineRingFrames ((UInt32)16384)
#define kHavocCineRingSamples ((UInt32)(kHavocCineRingFrames * kHavocCineChannels))

#define kHavocCineDeviceName CFSTR("HavocCine Virtual Mic")
#define kHavocCineInputStreamName CFSTR("HavocCine Virtual Mic Input")
#define kHavocCineOutputStreamName CFSTR("HavocCine Virtual Mic Output")
#define kHavocCineManufacturer CFSTR("HavocCine")
#define kHavocCineModelName CFSTR("HavocCine Virtual Audio Cable")
#define kHavocCineDeviceUID CFSTR("HavocCineVirtualMic:0")
#define kHavocCineModelUID CFSTR("HavocCineVirtualMic:Model")
#define kHavocCineBundleID CFSTR("com.havoc_cine.audio.virtualmic")

typedef struct {
    pthread_mutex_t lock;
    pthread_mutex_t ioLock;
    UInt32 refCount;
    AudioServerPlugInHostRef host;
    Float64 sampleRate;
    UInt32 ioRunning;
    bool inputActive;
    bool outputActive;
    Float64 hostTicksPerFrame;
    Float64 anchorSampleTime;
    UInt64 anchorHostTime;
    UInt64 timelineSeed;
    Float32 *ring;
} HavocCineDriverState;

extern HavocCineDriverState gHavocCine;

const Float64 *havoc_cine_rates(UInt32 *outCount);
bool havoc_cine_rate_supported(Float64 rate);
void havoc_cine_fill_format(AudioStreamBasicDescription *outFormat, Float64 rate);
Float64 havoc_cine_host_ticks_per_frame(Float64 rate);
UInt32 havoc_cine_streams_in_scope(AudioObjectPropertyScope scope, AudioObjectID *outStreams);
OSStatus havoc_cine_request_rate(Float64 rate);

Boolean havoc_cine_plugin_has(const AudioObjectPropertyAddress *address);
OSStatus havoc_cine_plugin_settable(const AudioObjectPropertyAddress *address, Boolean *outSettable);
OSStatus havoc_cine_plugin_size(const AudioObjectPropertyAddress *address, UInt32 *outSize);
OSStatus havoc_cine_plugin_get(const AudioObjectPropertyAddress *address, UInt32 qualifierSize,
                           const void *qualifier, UInt32 dataSize, UInt32 *outSize, void *outData);

Boolean havoc_cine_device_has(const AudioObjectPropertyAddress *address);
OSStatus havoc_cine_device_settable(const AudioObjectPropertyAddress *address, Boolean *outSettable);
OSStatus havoc_cine_device_size(const AudioObjectPropertyAddress *address, UInt32 *outSize);
OSStatus havoc_cine_device_get(const AudioObjectPropertyAddress *address, UInt32 dataSize,
                           UInt32 *outSize, void *outData);
OSStatus havoc_cine_device_set(const AudioObjectPropertyAddress *address, UInt32 dataSize,
                           const void *data);

Boolean havoc_cine_stream_has(AudioObjectID stream, const AudioObjectPropertyAddress *address);
OSStatus havoc_cine_stream_settable(AudioObjectID stream, const AudioObjectPropertyAddress *address,
                                Boolean *outSettable);
OSStatus havoc_cine_stream_size(AudioObjectID stream, const AudioObjectPropertyAddress *address,
                            UInt32 *outSize);
OSStatus havoc_cine_stream_get(AudioObjectID stream, const AudioObjectPropertyAddress *address,
                           UInt32 dataSize, UInt32 *outSize, void *outData);
OSStatus havoc_cine_stream_set(AudioObjectID stream, const AudioObjectPropertyAddress *address,
                           UInt32 dataSize, const void *data);

OSStatus havoc_cine_start_io(AudioServerPlugInDriverRef driver, AudioObjectID device, UInt32 client);
OSStatus havoc_cine_stop_io(AudioServerPlugInDriverRef driver, AudioObjectID device, UInt32 client);
OSStatus havoc_cine_zero_timestamp(AudioServerPlugInDriverRef driver, AudioObjectID device,
                               UInt32 client, Float64 *outSampleTime, UInt64 *outHostTime,
                               UInt64 *outSeed);
OSStatus havoc_cine_will_do_io(AudioServerPlugInDriverRef driver, AudioObjectID device, UInt32 client,
                           UInt32 operation, Boolean *outWillDo, Boolean *outWillDoInPlace);
OSStatus havoc_cine_begin_io(AudioServerPlugInDriverRef driver, AudioObjectID device, UInt32 client,
                         UInt32 operation, UInt32 frames, const AudioServerPlugInIOCycleInfo *cycle);
OSStatus havoc_cine_do_io(AudioServerPlugInDriverRef driver, AudioObjectID device, AudioObjectID stream,
                      UInt32 client, UInt32 operation, UInt32 frames,
                      const AudioServerPlugInIOCycleInfo *cycle, void *mainBuffer,
                      void *secondaryBuffer);
OSStatus havoc_cine_end_io(AudioServerPlugInDriverRef driver, AudioObjectID device, UInt32 client,
                       UInt32 operation, UInt32 frames, const AudioServerPlugInIOCycleInfo *cycle);
void havoc_cine_silence_ring(void);

#endif
