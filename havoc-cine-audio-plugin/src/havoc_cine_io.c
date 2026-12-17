#include "havoc_cine_driver.h"

static UInt32 havoc_cine_ring_offset(Float64 sampleTime)
{
    SInt64 frame = (SInt64)sampleTime;
    SInt64 wrapped = frame % (SInt64)kHavocCineRingFrames;
    if (wrapped < 0) {
        wrapped += (SInt64)kHavocCineRingFrames;
    }
    return (UInt32)wrapped;
}

static void havoc_cine_ring_write(const Float32 *source, UInt32 offset, UInt32 frames)
{
    UInt32 head = kHavocCineRingFrames - offset;
    if (head > frames) {
        head = frames;
    }
    memcpy(gHavocCine.ring + (size_t)offset * kHavocCineChannels, source,
           (size_t)head * kHavocCineBytesPerFrame);
    UInt32 tail = frames - head;
    if (tail > 0) {
        memcpy(gHavocCine.ring, source + (size_t)head * kHavocCineChannels,
               (size_t)tail * kHavocCineBytesPerFrame);
    }
}

static void havoc_cine_ring_read(Float32 *destination, UInt32 offset, UInt32 frames)
{
    UInt32 head = kHavocCineRingFrames - offset;
    if (head > frames) {
        head = frames;
    }
    memcpy(destination, gHavocCine.ring + (size_t)offset * kHavocCineChannels,
           (size_t)head * kHavocCineBytesPerFrame);
    UInt32 tail = frames - head;
    if (tail > 0) {
        memcpy(destination + (size_t)head * kHavocCineChannels, gHavocCine.ring,
               (size_t)tail * kHavocCineBytesPerFrame);
    }
}

OSStatus havoc_cine_start_io(AudioServerPlugInDriverRef driver, AudioObjectID device, UInt32 client)
{
    (void)driver;
    (void)client;
    if (device != kHavocCineDeviceObjectID) {
        return kAudioHardwareBadObjectError;
    }
    pthread_mutex_lock(&gHavocCine.lock);
    Float64 rate = gHavocCine.sampleRate;
    pthread_mutex_unlock(&gHavocCine.lock);

    pthread_mutex_lock(&gHavocCine.ioLock);
    bool first = gHavocCine.ioRunning == 0;
    if (first) {
        gHavocCine.hostTicksPerFrame = havoc_cine_host_ticks_per_frame(rate);
        gHavocCine.anchorSampleTime = 0.0;
        gHavocCine.anchorHostTime = mach_absolute_time();
        gHavocCine.timelineSeed += 1;
    }
    gHavocCine.ioRunning += 1;
    pthread_mutex_unlock(&gHavocCine.ioLock);

    if (first) {
        havoc_cine_silence_ring();
    }
    return kAudioHardwareNoError;
}

OSStatus havoc_cine_stop_io(AudioServerPlugInDriverRef driver, AudioObjectID device, UInt32 client)
{
    (void)driver;
    (void)client;
    if (device != kHavocCineDeviceObjectID) {
        return kAudioHardwareBadObjectError;
    }
    pthread_mutex_lock(&gHavocCine.ioLock);
    if (gHavocCine.ioRunning > 0) {
        gHavocCine.ioRunning -= 1;
    }
    bool last = gHavocCine.ioRunning == 0;
    pthread_mutex_unlock(&gHavocCine.ioLock);
    if (last) {
        havoc_cine_silence_ring();
    }
    return kAudioHardwareNoError;
}

OSStatus havoc_cine_zero_timestamp(AudioServerPlugInDriverRef driver, AudioObjectID device,
                               UInt32 client, Float64 *outSampleTime, UInt64 *outHostTime,
                               UInt64 *outSeed)
{
    (void)driver;
    (void)client;
    if (device != kHavocCineDeviceObjectID) {
        return kAudioHardwareBadObjectError;
    }
    if (outSampleTime == NULL || outHostTime == NULL || outSeed == NULL) {
        return kAudioHardwareIllegalOperationError;
    }

    pthread_mutex_lock(&gHavocCine.ioLock);
    Float64 ticksPerRing = gHavocCine.hostTicksPerFrame * (Float64)kHavocCineRingFrames;
    UInt64 now = mach_absolute_time();
    if (ticksPerRing > 0.0 && now > gHavocCine.anchorHostTime) {
        Float64 elapsed = (Float64)(now - gHavocCine.anchorHostTime);
        if (elapsed >= ticksPerRing) {
            Float64 periods = (Float64)(UInt64)(elapsed / ticksPerRing);
            gHavocCine.anchorSampleTime += periods * (Float64)kHavocCineRingFrames;
            gHavocCine.anchorHostTime += (UInt64)(periods * ticksPerRing);
        }
    }
    *outSampleTime = gHavocCine.anchorSampleTime;
    *outHostTime = gHavocCine.anchorHostTime;
    *outSeed = gHavocCine.timelineSeed;
    pthread_mutex_unlock(&gHavocCine.ioLock);
    return kAudioHardwareNoError;
}

OSStatus havoc_cine_will_do_io(AudioServerPlugInDriverRef driver, AudioObjectID device, UInt32 client,
                           UInt32 operation, Boolean *outWillDo, Boolean *outWillDoInPlace)
{
    (void)driver;
    (void)client;
    if (device != kHavocCineDeviceObjectID) {
        return kAudioHardwareBadObjectError;
    }
    if (outWillDo == NULL || outWillDoInPlace == NULL) {
        return kAudioHardwareIllegalOperationError;
    }
    Boolean handled = operation == kAudioServerPlugInIOOperationReadInput ||
                      operation == kAudioServerPlugInIOOperationWriteMix;
    *outWillDo = handled;
    *outWillDoInPlace = true;
    return kAudioHardwareNoError;
}

OSStatus havoc_cine_begin_io(AudioServerPlugInDriverRef driver, AudioObjectID device, UInt32 client,
                         UInt32 operation, UInt32 frames, const AudioServerPlugInIOCycleInfo *cycle)
{
    (void)driver;
    (void)client;
    (void)operation;
    (void)frames;
    (void)cycle;
    if (device != kHavocCineDeviceObjectID) {
        return kAudioHardwareBadObjectError;
    }
    return kAudioHardwareNoError;
}

OSStatus havoc_cine_do_io(AudioServerPlugInDriverRef driver, AudioObjectID device, AudioObjectID stream,
                      UInt32 client, UInt32 operation, UInt32 frames,
                      const AudioServerPlugInIOCycleInfo *cycle, void *mainBuffer,
                      void *secondaryBuffer)
{
    (void)driver;
    (void)stream;
    (void)client;
    (void)secondaryBuffer;
    if (device != kHavocCineDeviceObjectID) {
        return kAudioHardwareBadObjectError;
    }
    if (mainBuffer == NULL || cycle == NULL || frames == 0) {
        return kAudioHardwareNoError;
    }
    if (frames > kHavocCineRingFrames) {
        frames = kHavocCineRingFrames;
    }

    if (operation == kAudioServerPlugInIOOperationWriteMix) {
        havoc_cine_ring_write((const Float32 *)mainBuffer,
                          havoc_cine_ring_offset(cycle->mOutputTime.mSampleTime), frames);
        return kAudioHardwareNoError;
    }

    if (operation == kAudioServerPlugInIOOperationReadInput) {
        havoc_cine_ring_read((Float32 *)mainBuffer,
                         havoc_cine_ring_offset(cycle->mInputTime.mSampleTime), frames);
        return kAudioHardwareNoError;
    }

    return kAudioHardwareNoError;
}

OSStatus havoc_cine_end_io(AudioServerPlugInDriverRef driver, AudioObjectID device, UInt32 client,
                       UInt32 operation, UInt32 frames, const AudioServerPlugInIOCycleInfo *cycle)
{
    (void)driver;
    (void)client;
    (void)operation;
    (void)frames;
    (void)cycle;
    if (device != kHavocCineDeviceObjectID) {
        return kAudioHardwareBadObjectError;
    }
    return kAudioHardwareNoError;
}
