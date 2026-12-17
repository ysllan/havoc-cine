package android.content.pm

import havoc.compat.host.PlatformHost

class ApplicationInfo {

    @JvmField
    var dataDir: String = PlatformHost.dataDir.absolutePath
}
