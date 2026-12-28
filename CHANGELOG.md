0.45 (2025-12-28)
===============
* Security: hardened `sendEmail` (server-side validation and limits, HTML escaping, header-injection protection, reCAPTCHA hostname check, no internal error leaks); `api` has 0 npm audit findings
* Security: CSP, HSTS and other security headers in `staticwebapp.config.json`; external links use `rel="noopener noreferrer"`
* Fix: contact form could be submitted without solving reCAPTCHA, stale captcha token after a failed send, endless spinner, leaked console logs
* Fix: no navigation below 920px (added accessible mobile menu), wrong logo alt text, Software list key warning, clipped details animation
* UI: modern redesign keeping the blue and gold palette; WCAG AA contrast, keyboard and screen-reader support, reduced-motion support
* CI: checkout v4, frontend and API tests run before deploy
* Tests: replaced the CRA template test, added Form and API validation tests

0.44 (2025-08-21)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/51
* Hide Carbon Tracker unfinished software

0.43 (2025-08-21)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/50
* Add spinner when send request is submitting

0.42 (2025-08-20)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/49
* Delete require dependecy in sendEmail function
* Implement languages for reCaptcha

0.41 (2025-08-20)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/48
* Implement Google reCAPTCHA v2

0.40 (2025-08-19)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/45
* Implement media query for Contact
* Inherit font family in TextArea and Input fields
* Add 'api' path to workload

0.39 (2025-08-17)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/44
* Develop Contact section
* Create Contact Info component
* Create Contact Form component
* Develop and implement Azure Function and align it with Azure Communication Services

0.38 (2025-08-10)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/42
* Create media query for Footer
* Add InProgress component to Academy
* Replace old AWS links to new Azure Blob storage url's

0.37 (2025-08-08)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/41
* Create and configure footer together with content and locale

0.36 (2025-08-08)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/40
* Set Link to whole section component

0.35 (2025-08-07)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/38
* Change Home page images 

0.34 (2025-08-07)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/36
* Synchronize image, progres bar and add fade
* Add arrows for changing slide next and previous
* Add pause button, status and functionality to stop slide

0.33 (2025-08-07)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/34
* Update dependencies and align configuration if needed

0.32 (2025-08-05)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/32
* Create and apply favicon together with text

0.31 (2025-08-03)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/31
* Create InProgress component and implement it in Project section

0.30 (2025-08-03)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/29
* Fix Logo width and change media query from 1024 to 1100
* Delete Dockerfile and nginx configuration

0.29 (2025-08-01)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/20
* Fix scripts build in package.json, file was not copied because of lack of dir

0.28 (2025-08-01)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/19
* Create staticwebapp.config.json file

0.27 (2025-07-28)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/18
* eslint /* eslint-disable react/jsx-pascal-case */ for $styled_components
* Update Babel and BrowsersList

0.26 (2025-07-28)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/16
* Change azure workflow by adding build output
* Delete AWS workflow

0.25 (2025-02-06)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/15
* Create Software details component
* Add Software data includes youtube video
* Implement downlaod function for exe and doc

0.24 (2025-02-02)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/14
* Create Software tab contains software elements and data
* Adjust components for mobile devices
* Install css transition
* Create dropdown for software details
* Extend locales files by software descriptions

0.23 (2025-01-27)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/13
* Refactor Home page by creating ImageSlider
* Refactor Home page by creating Sections
* Adjust above for mobile

0.22 (2025-01-18)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/12
* Configure nginx to handle spa

0.21 (2025-01-18)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/11
* Add proper sections to nginx.conf

0.20 (2025-01-18)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/10
* Certs included into project

0.19 (2025-01-18)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/9
* Change nginx location parameters
* Fix path to nginx.conf in Dockerfile

0.18 (2025-01-18)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/8
* Create nginx.conf and extend dockerfile

0.17 (2025-01-17)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/7
* Fix navigation container for mobile devices
* Add info about developer to home page
* Implement multi language functionality
* Add react tooltip and add tooltips for language button

0.16 (2025-01-17)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/6
* Adjust for mobile devices

0.15 (2025-01-16)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/5
* Design and create home page

0.14 (2025-01-12)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/4
* Create animation on navigation
* Change secondary color from black to steelblue

0.13 (2025-01-07)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/3
* Create Dockerfile
* Create buildandpush.yml

0.12 (2025-01-07)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/2)
* Create and implement navigation menu with simple templates of child components
* Align navigation with react router

0.11 (2025-01-06)
===============
* [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web/pull/1)
* Add dependencies react-router, styled-components
* Create basics components and simple react router
* Create Banner includes logo

0.1 (2025-01-06)
===============
* Create new react app - [@BartoszDziurowicz](https://github.com/AthenaHouse/athena-web)