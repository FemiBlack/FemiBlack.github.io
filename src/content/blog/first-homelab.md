---
title: "Pi-hole: First step on my homelab journey"
description: "Setting up Pi-hole on a Raspberry Pi 4"
pubDate: "Nov 15 2026"
isPublished: true
tags: ["homelab"]
---

Every once in a while, I "wake up from my slumber" and remember that I can just do things, like setting up a homelab or tinkering with a long-forgotten Pi.

A couple of years ago, for my final year university project, I bought a Raspberry Pi 4. I presented my project, graduated, and put it right back into the box to gather dust.

Of recent, I've been lurking in the [/r/selfhosted](https://www.reddit.com/r/selfhosted/) subreddit, out of an urgent curiosity about how to be more in control of my data. A thread listed [Pi-hole](https://pi-hole.net/) as a DNS sink for ads and trackers.

In plain terms: Pi-hole acts as the DNS server for your network. Every time a device tries to load something, it first asks DNS for the address of the site. If that address belongs to a known ad or tracker domain, Pi-hole answers with nothing, so the ad never loads. It works for every device on the network, with nothing to install on each one.

And I finally had a reason to use that Pi. I've got very loving parents who _really_ hate those pesky "Your device is infected!", "Storage almost full!" and "Boost your memory now!" pop-ups, yet constantly feel the urge to press the download button. It's been a concern of mine. I tried a little ad awareness lesson, but alas, a few creative ads still get them occasionally.

I had previously installed [AdAway](https://adaway.org/) on their Android devices, and it's certainly helped. But since I used the VPN version (no rooting needed), it isn't a very permanent solution: Android only allows one VPN connection at a time, and sometimes the VPN just doesn't start automatically. Pi-hole is a more permanent fix, because it blocks things at the network level. I just need to hook it up to the home router!

So I dusted off my Pi and got to work. I flashed the OS with the [Raspberry Pi Imager](https://www.raspberrypi.com/software/), SSH'd in, and the Pi-hole install was a single command:

```bash
curl -sSL https://install.pi-hole.net | bash
```

The installer walks you through the rest with simple prompts. If you want to follow along, the [official Pi-hole docs](https://docs.pi-hole.net/main/basic-install/) explain it better than I could. One thing worth knowing: Pi-hole needs a fixed IP address, so your router always finds it in the same place.

The last step was hooking it up. I logged into my router and changed the DNS server to the Pi's IP address, so every device on the network now asks Pi-hole first.

Another bonus I got from the subreddit was [Tailscale](https://tailscale.com/), which **really** does feel like magic. Setup was just as quick:

```bash
curl -fsSL https://tailscale.com/install.sh | sh
sudo tailscale up
```

Then I gave my new homelab Pi a custom name that I can SSH into from anywhere. It also means I can open the Pi-hole dashboard when I'm away from home without needing to remember its IP address or expose it to the internet, and I could even point my phone's DNS at it so the ad blocking follows me around!

<!-- > I'm aware I could use Headscale or NetBird as a self-hosted alternative to Tailscale, but... everything in moderation. Tailscale is a great service, and I'm fine with not having to deploy and maintain my own version of it. -->

### The result

It's been 3 days, and Pi-hole has blocked roughly 10% of the DNS queries on our network. My parents haven't mentioned any scary pop-ups yet, which I'm choosing to take as a win. I'm still waiting for the first "why is this website broken?" call, since overly aggressive blocking can break some sites. If it happens, I'll whitelist the domain or provide a config page as this smart reddittor did in a [post](https://www.reddit.com/r/pihole/s/uMx5XBRHgD), fingers crossed.

### Conclusion

In conclusion, I'm really happy I got to do this, and I can sleep with a bit more peace of mind. I definitely see myself tinkering with the Pi to run a few more services on it, and hopefully getting a _big-boy_ upgrade on devices later on.

And for the readers who've made it this far, I'd love to hear what other cool or useful self-hosted utilities you've set up!
