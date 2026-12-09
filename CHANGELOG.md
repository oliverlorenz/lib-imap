## [1.3.2](https://github.com/oliverlorenz/lib-imap/compare/v1.3.1...v1.3.2) (2026-12-09)

### Bug Fixes

* **deps:** bump nodemailer and imapflow ([#28](https://github.com/oliverlorenz/lib-imap/issues/28)) ([36e9353](https://github.com/oliverlorenz/lib-imap/commit/36e9353deea25d7f17b59fd9e01bcdaa64c23ca2))
* reject empty message sequences instead of sending an invalid IMAP command ([#64](https://github.com/oliverlorenz/lib-imap/issues/64)) ([744626b](https://github.com/oliverlorenz/lib-imap/commit/744626b4f98e7aab6f160bd79bfd190ed094ce6c)), closes [#43](https://github.com/oliverlorenz/lib-imap/issues/43)

## [1.3.1](https://github.com/oliverlorenz/lib-imap/compare/v1.3.0...v1.3.1) (2026-12-09)

### Bug Fixes

* package.json license (ISC) contradicts LICENSE file (MIT) ([#54](https://github.com/oliverlorenz/lib-imap/issues/54)) ([072248b](https://github.com/oliverlorenz/lib-imap/commit/072248b888ce5a955f728c4c38734d8821103aa9)), closes [#38](https://github.com/oliverlorenz/lib-imap/issues/38)

## [1.3.0](https://github.com/oliverlorenz/lib-imap/compare/v1.2.0...v1.3.0) (2026-06-25)

### Features

* support MessageSequence (single UID, array, range) in flag and move/delete methods ([a0dcfa0](https://github.com/oliverlorenz/lib-imap/commit/a0dcfa044d1e67ae07a289b18843333fbc327cf3)), closes [#18](https://github.com/oliverlorenz/lib-imap/issues/18)

## [1.2.0](https://github.com/oliverlorenz/lib-imap/compare/v1.1.0...v1.2.0) (2026-06-25)

### Features

* add addFlag and removeFlag methods to MessageService ([5a46911](https://github.com/oliverlorenz/lib-imap/commit/5a46911355400ecc77607c5227b5444e78eb5f64)), closes [#16](https://github.com/oliverlorenz/lib-imap/issues/16)

## [1.1.0](https://github.com/oliverlorenz/lib-imap/compare/v1.0.0...v1.1.0) (2026-05-28)

### Features

* **message:** add full search filter support to fetchMessages ([1aff4e4](https://github.com/oliverlorenz/lib-imap/commit/1aff4e48d8fbd0673f6adb479c0c207de402397e))
* **message:** add since option to fetchMessages for date-based filtering ([0bb18ff](https://github.com/oliverlorenz/lib-imap/commit/0bb18ffafdf19af5d661edb56314de8be86fe186))

## 1.0.0 (2026-05-28)

### Features

* implement initial IMAP library with mailbox and message domains ([ca344cf](https://github.com/oliverlorenz/lib-imap/commit/ca344cf7c83a3cce8da42588661734ce20054150))

### Bug Fixes

* add public modifiers, files pattern to eslint config, and prettier formatting ([73a540f](https://github.com/oliverlorenz/lib-imap/commit/73a540f052c57de5b845cbe83cac0949aa86e39b))
* **ci:** allow github-actions to bypass branch protection for semantic-release ([7c030d7](https://github.com/oliverlorenz/lib-imap/commit/7c030d74ac65f86b3d63960103ef06b5b35f785f))
