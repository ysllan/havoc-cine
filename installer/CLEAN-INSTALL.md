# Clean install

Select **Clean install** on Installer's components screen to reset Havoc Cine before
installing the bundled version. This option is off by default and also works
when Installer would normally offer Repair, Update, or Downgrade.

It closes Havoc Cine, deletes the current user's `%APPDATA%\gg.havoc.cine` and
`%LOCALAPPDATA%\gg.havoc.cine` folders (including settings, sign-ins, local library,
add-ons, game saves stored there, and WebView storage), clears Havoc Cine's named
temporary caches, and removes the selected installation and detected previous
installation. Shortcuts and uninstall registration are recreated by installation.
The component selections on the screen apply to the fresh installation.

Files in external media, download, or game folders and remote account data are
not deleted. Other Windows users' profiles are not reset.

Cleanup errors stop installation and are displayed in Installer. If Installer is
running from inside the installation folder, run it from Downloads instead.
