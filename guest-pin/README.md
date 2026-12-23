# VECTOR Home — Guest PIN: Home, Lock & Access

**Share a guest PIN for a single entry.**

![VECTOR Home — Guest PIN: Home, Lock & Access preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-home/guest-pin](https://veraetogrex-portfolio.github.io/vector-home/guest-pin/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-home/guest-pin/mockup/vector-home-guest-pin.html)

A smart home dashboard on smoked glass over the living room: the front door of Maple House is left open before a guest arrives. Lock door throws the bolt on the floor plan, Create guest PIN types a one-time code into the door keypad, and Share PIN sends it to the guest — valid until 23:00 for one entry. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Home for Maple House, Wed, Dec 23 · 20:14. The front door on the floor plan is amber and marked Unlocked, the lock card offers Lock door, and Noor, the guest arriving at 21:00, has No access.
- Click Lock door (or press Enter on it): the bolt slides from the door into the frame and the door turns from amber to green. Locked · 20:14 · by Nora · app replaces the button, the header chip reads Secured, and 20:14 Front door locked joins Tonight. Noor still has No access.
- Click Lock: the door keypad, Temporary access with Create guest PIN, and the porch camera.
- Click Create guest PIN: the digits 4 8 2 9 rise into the keypad cells one at a time, each key lights up as it is pressed, and PIN 4829 ready · Valid until 23:00 · Single entry takes the place of the button.
- Click Access: the access codes of the front door, with Guest · 4829 for Noor Haddad at the top, Ready.
- Click Share PIN: the guest row turns green, Ready becomes Sent · 20:15 and the button Resend, Guest access active · Until 23:00 · 1 entry opens inside the row, the PIN card shows the message sent to Noor, and 20:15 PIN sent to Noor joins the access log.
- Click Home: the front door stays green and locked. Reload the page to start from the open door again.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `guest-pin/index.html`, or copy the three files from `guest-pin/` into your project.

## License

MIT
