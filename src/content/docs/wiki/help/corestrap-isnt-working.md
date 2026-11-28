---
title: Corestrap isn't working
---

:::note
This is about Corestrap not working. If your issue is about Roblox itself not working, [see here](/wiki/help/roblox-crashes-or-does-not-launch/).
:::

## It's not launching with Roblox

**Problem:** Roblox launches, but it doesn't launch with Corestrap features. You don't see the Corestrap launcher show.

To fix this, launch Roblox with Corestrap manually once. This will register Corestrap as Roblox's web launch handler.

Don't launch Roblox through the normal 'Roblox Player' icon when using Corestrap, as it'll undo that.

![Screenshot of the Windows Desktop, showing both the 'Roblox Player' and Corestrap's 'Launch Roblox' icons.](@assets-wiki/shortcuts-roblox-and-bloxstrap.png)

## Corestrap doesn't open at all

**Problem:** Corestrap does nothing when trying to run it. No installer, no main menu, absolutely nothing. 

This is happening likely because you have an outdated version of the .NET 6 runtime installed.

Be sure that you have the latest version installed. [Download it here.](https://aka.ms/dotnet-core-applaunch?missing_runtime=true&arch=x64&rid=win11-x64&apphost_version=6.0.20&gui=true)

![Screenshot of the Windows Settings app in 'Apps & Features', showing 'Microsoft Windows Desktop Runtime - 6.0.16'](@assets-wiki/runtime.png)
