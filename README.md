# Dark Mode for Udemy

I made this unofficial Chrome extension for my own use after running into issues with other Udemy dark mode extensions.

## What's new in 1.21

- The email and security code fields now have dark backgrounds so you can read the labels and what you type.
- Fixed light text on a light background at the bottom of the login form.
- Darkened the background and toned down the pattern on the "Get Personal Plan" banner and other banners that use the same layout.
- Made the menu, search and cart icons easier to see on narrow screens.
- Darkened the navigation menu, its submenus and the overlay behind them. Improved contrast for the close button, icons and language selector.
- Improved contrast for prices, payment options, links and the order summary on the Personal Plan checkout page. Stripe's card fields keep their light background.
- Fixed a problem that made the text hard to read when hovering over Monthly access or Annual access.

## Previous fixes in 1.2

- Fixed the dark text and icons in the course reviews window. The "Show more reviews" button now matches the other buttons.
- Fixed white text on a white background next to the checkbox on the Payment Methods page.

## Testing

I checked the header icons and navigation menu in Chrome on Linux for version 1.21. I also tested both fixes from version 1.2 in Chrome. In version 1.0.1, I also tested the video player, sidebar, quizzes, coding exercises, purchases and checkout, recommendations, topic pages, and creating and managing course lists. I haven't tested Udemy Labs because it requires a subscription.

## Install in Chrome

1. Download and extract the ZIP.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the extracted folder containing `manifest.json`.
4. Pin the extension from Chrome's Extensions menu if you want it on the toolbar. Click the pink **D** to toggle dark mode. The small dot is green when dark mode is on and red when it's off.

