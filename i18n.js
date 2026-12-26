// Переключатель языков: украинский (по умолчанию), русский, английский.
// Исходный текст страниц — на русском; здесь переводы на uk и en.
{
const D = {
'+ Плейлист': ['+ Плейлист', '+ Playlist'],
', и момент уже сохранён.': [', і момент уже збережено.', ', and the moment is already saved.'],
', когда случится что-то эпичное.': [', коли станеться щось епічне.', ' when something epic happens.'],
'1 клик': ['1 клік', '1 click'],
'1 кГц — разборчивость': ['1 кГц — розбірливість', '1 kHz — clarity'],
'14 кГц — свежесть': ['14 кГц — свіжість', '14 kHz — air'],
'15 мин': ['15 хв', '15 min'],
'250 Гц — теплота': ['250 Гц — теплота', '250 Hz — warmth'],
'3 кГц — чёткость': ['3 кГц — чіткість', '3 kHz — presence'],
'60 Гц — глубина и вес': ['60 Гц — глибина і вага', '60 Hz — depth and weight'],
'8 кГц — яркость': ['8 кГц — яскравість', '8 kHz — brightness'],
'Ctrl+Alt+V включает и выключает эффект, не выходя из игры.': ['Ctrl+Alt+V вмикає і вимикає ефект, не виходячи з гри.', 'Ctrl+Alt+V turns the effect on and off without leaving the game.'],
'Ctrl+X открывает панель поверх игры: откатить, запись, микрофон.': ['Ctrl+X відкриває панель поверх гри: відкотити, запис, мікрофон.', 'Ctrl+X opens a panel over the game: replay, record, mic.'],
'Discord и игры': ['Discord та ігри', 'Discord and games'],
'Lyrqon бесплатный?': ['Lyrqon безкоштовний?', 'Is Lyrqon free?'],
'Lyrqon для Windows': ['Lyrqon для Windows', 'Lyrqon for Windows'],
'Lyrqon не связан со Spotify, YouTube и SoundCloud. Названия сервисов принадлежат их владельцам.': ['Lyrqon не пов’язаний зі Spotify, YouTube і SoundCloud. Назви сервісів належать їхнім власникам.', 'Lyrqon is not affiliated with Spotify, YouTube or SoundCloud. Service names belong to their owners.'],
'Lyrqon собирает Spotify, YouTube Music и SoundCloud в одно приложение для ПК. Твоя волна, свои плейлисты, эквалайзер и плеер прямо в игре.': ['Lyrqon збирає Spotify, YouTube Music і SoundCloud в один застосунок для ПК. Твоя хвиля, власні плейлисти, еквалайзер і плеєр просто в грі.', 'Lyrqon brings Spotify, YouTube Music and SoundCloud into one PC app. Your wave, your own playlists, an equalizer and a player right in your game.'],
'Lyrqon — музыкальное приложение для ПК: Spotify, YouTube Music и SoundCloud в одном окне. Моя волна, свои плейлисты, эквалайзер и плеер прямо в игре.': ['Lyrqon — музичний застосунок для ПК: Spotify, YouTube Music і SoundCloud в одному вікні. Моя хвиля, власні плейлисти, еквалайзер і плеєр просто в грі.', 'Lyrqon is a music app for PC: Spotify, YouTube Music and SoundCloud in one window. My Wave, your own playlists, an equalizer and an in-game player.'],
'Lyrqon — скачать': ['Lyrqon — завантажити', 'Lyrqon — download'],
'Ly-Wave бесплатный?': ['Ly-Wave безкоштовний?', 'Is Ly-Wave free?'],
'Ly-Wave встаёт между твоим микрофоном и программой. В Discord или игре выбираешь его виртуальный микрофон — и друзья слышат изменённый голос.': ['Ly-Wave стає між твоїм мікрофоном і програмою. У Discord чи грі обираєш його віртуальний мікрофон — і друзі чують змінений голос.', 'Ly-Wave sits between your mic and the app. Pick its virtual mic in Discord or a game, and your friends hear the changed voice.'],
'Ly-Wave для Windows': ['Ly-Wave для Windows', 'Ly-Wave for Windows'],
'Ly-Wave меняет голос на лету в Discord и играх. Робот, демон, бурундук, рация — и звуки по горячим клавишам.': ['Ly-Wave змінює голос на льоту в Discord та іграх. Робот, демон, бурундук, рація — і звуки на гарячих клавішах.', 'Ly-Wave changes your voice on the fly in Discord and games. Robot, demon, chipmunk, radio — plus sounds on hotkeys.'],
'Ly-Wave — бесплатная программа для изменения голоса на Windows.': ['Ly-Wave — безкоштовна програма для зміни голосу на Windows.', 'Ly-Wave is a free voice changer for Windows.'],
'Ly-Wave — программа для изменения голоса на ПК: голоса, эффекты, звуки, эквалайзер и горячие клавиши. Работает в Discord и играх.': ['Ly-Wave — програма для зміни голосу на ПК: голоси, ефекти, звуки, еквалайзер і гарячі клавіші. Працює в Discord та іграх.', 'Ly-Wave is a voice changer for PC: voices, effects, sounds, an equalizer and hotkeys. Works in Discord and games.'],
'Ly-Wave — скачать': ['Ly-Wave — завантажити', 'Ly-Wave — download'],
'Windows ругается на установщик. Что делать?': ['Windows сварить на інсталятор. Що робити?', 'Windows warns about the installer. What do I do?'],
'· Windows 10 и 11 (64-бит)': ['· Windows 10 і 11 (64-біт)', '· Windows 10 and 11 (64-bit)'],
'· Windows 10 и 11 · бесплатно': ['· Windows 10 і 11 · безкоштовно', '· Windows 10 and 11 · free'],
'Автозапуск': ['Автозапуск', 'Autostart'],
'Аня': ['Аня', 'Anya'],
'Аплодисменты': ['Оплески', 'Applause'],
'Бас': ['Бас', 'Bass'],
'Бас буст': ['Бас буст', 'Bass boost'],
'Без эффекта': ['Без ефекту', 'No effect'],
'Бесконечный поток из всех трёх сервисов сразу. Выбери настроение, и Lyrqon сам подберёт, что играть дальше.': ['Нескінченний потік з усіх трьох сервісів одразу. Обери настрій, і Lyrqon сам підбере, що грати далі.', 'An endless stream from all three services at once. Pick a mood and Lyrqon chooses what plays next.'],
'Библиотека клипов': ['Бібліотека кліпів', 'Clip library'],
'Брух': ['Брух', 'Bruh'],
'Бум': ['Бум', 'Boom'],
'Бурундук': ['Бурундук', 'Chipmunk'],
'В настройках голоса укажи виртуальный микрофон Ly-Wave.': ['У налаштуваннях голосу вкажи віртуальний мікрофон Ly-Wave.', 'In voice settings, choose the Ly-Wave virtual mic.'],
'В папке «Клипы» — открыть её можно кнопкой «Папка с клипами» внизу меню. Путь меняется в настройках.': ['У папці «Кліпи» — відкрити її можна кнопкою «Папка з кліпами» внизу меню. Шлях змінюється в налаштуваннях.', 'In the Clips folder — open it with the Clips folder button at the bottom of the menu. You can change the path in settings.'],
'ВКЛ': ['УВІМК', 'ON'],
'ВЫКЛ': ['ВИМК', 'OFF'],
'Вверх — мультяшно, вниз — басовито': ['Вгору — мультяшно, вниз — басовито', 'Up — cartoonish, down — deep'],
'Верхняя середина': ['Верхня середина', 'Upper mids'],
'Ветра нет': ['Вітру немає', 'No Wind'],
'Виртуальный микрофон': ['Віртуальний мікрофон', 'Virtual mic'],
'Вкл': ['Увімк', 'On'],
'Включи голос': ['Увімкни голос', 'Turn on a voice'],
'Включить / выключить эффект': ['Увімкнути / вимкнути ефект', 'Effect on / off'],
'Вместе с программой ставится виртуальный микрофон.': ['Разом із програмою встановлюється віртуальний мікрофон.', 'A virtual mic is installed along with the app.'],
'Воздух': ['Повітря', 'Air'],
'Возможности': ['Можливості', 'Features'],
'Войди в Spotify, YouTube Music или SoundCloud — какие нужны.': ['Увійди в Spotify, YouTube Music чи SoundCloud — які потрібні.', 'Sign in to Spotify, YouTube Music or SoundCloud — whichever you use.'],
'Вокал': ['Вокал', 'Vocals'],
'Вопросы': ['Питання', 'FAQ'],
'Вперёд': ['Далі', 'Next'],
'Все клипы и записи в одном месте, с превью и длительностью.': ['Усі кліпи й записи в одному місці, з прев’ю і тривалістю.', 'All clips and recordings in one place, with previews and lengths.'],
'Все клипы →': ['Усі кліпи →', 'All clips →'],
'Все приложения бесплатные, для Windows 10 и 11': ['Усі застосунки безкоштовні, для Windows 10 і 11', 'All apps are free, for Windows 10 and 11'],
'Вся твоя музыка в одном окне': ['Уся твоя музика в одному вікні', 'All your music in one window'],
'Всё для голоса в одном окне': ['Усе для голосу в одному вікні', 'Everything for your voice in one window'],
'Всё подряд': ['Усе поспіль', 'Everything'],
'Всё управляется, не выходя из игры.': ['Усім можна керувати, не виходячи з гри.', 'Control everything without leaving the game.'],
'Всё, что ты сохранил. Клипы лежат в папке на диске.': ['Усе, що ти зберіг. Кліпи лежать у папці на диску.', 'Everything you saved. Clips are stored in a folder on your drive.'],
'Выбери голос и жми Ctrl+Alt+V, чтобы включать и выключать эффект.': ['Обери голос і тисни Ctrl+Alt+V, щоб вмикати й вимикати ефект.', 'Pick a voice and press Ctrl+Alt+V to turn the effect on and off.'],
'Выбери длину отката': ['Обери довжину відкату', 'Pick the replay length'],
'Выбери микрофон в Discord': ['Обери мікрофон у Discord', 'Pick the mic in Discord'],
'Вывод в Discord и игры': ['Вивід у Discord та ігри', 'Output to Discord and games'],
'Выкл': ['Вимк', 'Off'],
'Выключить микрофон': ['Вимкнути мікрофон', 'Mute mic'],
'Высокие': ['Високі', 'Highs'],
'Высоко и смешно': ['Високо і смішно', 'High and funny'],
'Высокое': ['Висока', 'High'],
'Высота тона': ['Висота тону', 'Pitch'],
'Высота тона, робот, эхо, реверберация, перегруз — каждый крутится отдельно.': ['Висота тону, робот, ехо, реверберація, перевантаження — кожен крутиться окремо.', 'Pitch, robot, echo, reverb, distortion — each one has its own control.'],
'Где лежат клипы?': ['Де лежать кліпи?', 'Where are my clips?'],
'Гигант': ['Гігант', 'Giant'],
'Главная': ['Головна', 'Home'],
'Говори любым голосом': ['Говори будь-яким голосом', 'Speak in any voice'],
'Говоришь как обычно': ['Говориш як завжди', 'You talk as usual'],
'Голоса': ['Голоси', 'Voices'],
'Голоса в один клик': ['Голоси в один клік', 'One-click voices'],
'Голоса, эффекты, звуки и эквалайзер. Всё применяется сразу, пока ты говоришь, и всё можно повесить на горячие клавиши.': ['Голоси, ефекти, звуки й еквалайзер. Усе застосовується одразу, поки ти говориш, і все можна повісити на гарячі клавіші.', 'Voices, effects, sounds and an equalizer. Everything applies instantly while you talk, and anything can go on a hotkey.'],
'Горячие клавиши': ['Гарячі клавіші', 'Hotkeys'],
'Готовые голоса включаются сразу, без настройки. Понравился свой вариант — сохрани как пресет.': ['Готові голоси вмикаються одразу, без налаштування. Сподобався свій варіант — збережи як пресет.', 'Ready-made voices switch on instantly, no setup. Like your own mix? Save it as a preset.'],
'Громкость': ['Гучність', 'Volume'],
'Гудок': ['Гудок', 'Horn'],
'Да, в любой игре с голосовым чатом: выбери в ней тот же виртуальный микрофон.': ['Так, у будь-якій грі з голосовим чатом: обери в ній той самий віртуальний мікрофон.', 'Yes, in any game with voice chat: pick the same virtual mic there.'],
'Да, включи «Слышать себя» в настройках, чтобы проверить голос.': ['Так, увімкни «Чути себе» в налаштуваннях, щоб перевірити голос.', 'Yes, turn on “Hear myself” in settings to check your voice.'],
'Да, все голоса, эффекты и звуки бесплатные.': ['Так, усі голоси, ефекти й звуки безкоштовні.', 'Yes, all voices, effects and sounds are free.'],
'Да, есть веб-версия: открой её в Safari по ссылке в разделе скачивания.': ['Так, є веб-версія: відкрий її в Safari за посиланням у розділі завантаження.', 'Yes, there is a web version: open it in Safari via the link in the download section.'],
'Да, любые клавиши назначаются в настройках.': ['Так, будь-які клавіші призначаються в налаштуваннях.', 'Yes, you can set any keys in settings.'],
'Да, полностью бесплатный, без водяных знаков и ограничений по длине.': ['Так, повністю безкоштовний, без водяних знаків і обмежень за довжиною.', 'Yes, completely free, with no watermarks or length limits.'],
'Да, скачать и пользоваться можно бесплатно. Для некоторых сервисов (например, Spotify) полное прослушивание зависит от твоей подписки в самом сервисе.': ['Так, завантажити й користуватися можна безкоштовно. Для деяких сервісів (наприклад, Spotify) повне прослуховування залежить від твоєї підписки в самому сервісі.', 'Yes, it is free to download and use. For some services (like Spotify), full playback depends on your subscription to that service.'],
'Демо: голос в браузере не меняется, звуки — для примера': ['Демо: голос у браузері не змінюється, звуки — для прикладу', 'Demo: your voice doesn’t change in the browser, sounds are examples'],
'Демо: клипы для примера, видео не пишется': ['Демо: кліпи для прикладу, відео не записується', 'Demo: sample clips, no video is recorded'],
'Демо: треки и ники для примера, звук не играет': ['Демо: треки й ніки для прикладу, звук не грає', 'Demo: sample tracks and names, no sound plays'],
'Демон': ['Демон', 'Demon'],
'Демонический смех': ['Демонічний сміх', 'Demonic laugh'],
'Дима': ['Діма', 'Dima'],
'Динь': ['Дзень', 'Ding'],
'Длина отката': ['Довжина відкату', 'Replay length'],
'Длинные катки и стримы целиком — по Alt+F9.': ['Довгі катки й стріми повністю — на Alt+F9.', 'Full long matches and streams — with Alt+F9.'],
'Для катки': ['Для катки', 'Game time'],
'Дорожка микрофона': ['Доріжка мікрофона', 'Mic track'],
'Друзья': ['Друзі', 'Friends'],
'Друзья слышат новый голос': ['Друзі чують новий голос', 'Friends hear the new voice'],
'Соцсети': ['Соцмережі', 'Socials'],
'Наши соцсети': ['Наші соцмережі', 'Follow us'],
'Новости, обновления и бета-версии — первыми там.': ['Новини, оновлення та бета-версії — першими там.', 'News, updates and beta builds land there first.'],
'Все приложения Ly бесплатные': ['Усі застосунки Ly безкоштовні', 'All Ly apps are free'],
'Lyrqon для iPhone — скоро.': ['Lyrqon для iPhone — незабаром.', 'Lyrqon for iPhone — coming soon.'],
'Пока нет, версия для iPhone скоро появится. Сейчас Lyrqon доступен для Windows и Mac.': ['Поки що ні, версія для iPhone незабаром з’явиться. Зараз Lyrqon доступний для Windows і Mac.', 'Not yet — the iPhone version is coming soon. For now Lyrqon is available for Windows and Mac.'],
'Lyrqon для Meta Quest': ['Lyrqon для Meta Quest', 'Lyrqon for Meta Quest'],
'Бета': ['Бета', 'Beta'],
'· Quest 2, Quest 3 и Quest 3S · файл APK, 0,6 МБ': ['· Quest 2, Quest 3 і Quest 3S · файл APK, 0,6 МБ', '· Quest 2, Quest 3 and Quest 3S · APK file, 0.6 MB'],
'Скачать для Meta Quest': ['Завантажити для Meta Quest', 'Download for Meta Quest'],
'Как установить на Quest': ['Як встановити на Quest', 'How to install on Quest'],
'Включи режим разработчика.': ['Увімкни режим розробника.', 'Turn on developer mode.'],
'В приложении Meta Horizon на телефоне открой настройки своего шлема и включи «Режим разработчика». Meta попросит один раз создать бесплатную организацию разработчика.': ['У застосунку Meta Horizon на телефоні відкрий налаштування свого шолома й увімкни «Режим розробника». Meta попросить один раз створити безкоштовну організацію розробника.', 'In the Meta Horizon app on your phone, open your headset settings and turn on Developer Mode. Meta will ask you to create a free developer organization once.'],
'Скачай Lyrqon-Quest.apk': ['Завантаж Lyrqon-Quest.apk', 'Download Lyrqon-Quest.apk'],
'на компьютер кнопкой выше. Проверь, что файл называется именно': ['на комп’ютер кнопкою вище. Перевір, що файл називається саме', 'to your computer with the button above. Make sure the file ends in'],
', а не': [', а не', ', not'],
'Поставь SideQuest': ['Встанови SideQuest', 'Install SideQuest'],
'на компьютер (бесплатная программа с sidequestvr.com) и подключи Quest кабелем USB-C.': ['на комп’ютер (безкоштовна програма з sidequestvr.com) і підключи Quest кабелем USB-C.', 'on your computer (a free app from sidequestvr.com) and connect the Quest with a USB-C cable.'],
'Разреши отладку по USB': ['Дозволь налагодження через USB', 'Allow USB debugging'],
': в шлеме появится окно, нажми «Разрешить».': [': у шоломі з’явиться вікно, натисни «Дозволити».', ': a prompt appears in the headset, tap Allow.'],
'Установи файл': ['Встанови файл', 'Install the file'],
': в SideQuest нажми кнопку установки APK и выбери Lyrqon-Quest.apk.': [': у SideQuest натисни кнопку встановлення APK і вибери Lyrqon-Quest.apk.', ': in SideQuest, click the install APK button and pick Lyrqon-Quest.apk.'],
'Запусти': ['Запусти', 'Launch it'],
': в шлеме открой «Библиотеку», выбери раздел «Неизвестные источники» и найди Lyrqon.': [': у шоломі відкрий «Бібліотеку», вибери розділ «Невідомі джерела» і знайди Lyrqon.', ': in the headset, open your Library, choose Unknown Sources and find Lyrqon.'],
'Скачать для Mac': ['Завантажити для Mac', 'Download for Mac'],
'Lyrqon для Mac': ['Lyrqon для Mac', 'Lyrqon for Mac'],
'· macOS, Apple Silicon и Intel': ['· macOS, Apple Silicon та Intel', '· macOS, Apple Silicon and Intel'],
'· Windows и macOS · бесплатно': ['· Windows і macOS · безкоштовно', '· Windows and macOS · free'],
'Есть ли версия для Mac?': ['Чи є версія для Mac?', 'Is there a Mac version?'],
'Да, Lyrqon работает на macOS — на Mac с Apple Silicon и с Intel. Нажми «Скачать для Mac» и выбери свою версию: Apple Silicon (M1 и новее) или Intel.': ['Так, Lyrqon працює на macOS — на Mac з Apple Silicon та з Intel. Натисни «Завантажити для Mac» і обери свою версію: Apple Silicon (M1 і новіші) або Intel.', 'Yes, Lyrqon runs on macOS — on both Apple Silicon and Intel Macs. Click “Download for Mac” and pick your version: Apple Silicon (M1 and newer) or Intel.'],
'Выбор версии для Mac': ['Вибір версії для Mac', 'Choose your Mac version'],
'Какой у тебя Mac?': ['Який у тебе Mac?', 'Which Mac do you have?'],
'Проверь: меню Apple → «Об этом Mac» → строка «Чип» или «Процессор».': ['Перевір: меню Apple → «Про цей Mac» → рядок «Чип» або «Процесор».', 'Check: Apple menu → About This Mac → the “Chip” or “Processor” line.'],
'Чип M1, M2, M3, M4 и новее': ['Чип M1, M2, M3, M4 і новіші', 'M1, M2, M3, M4 chip and newer'],
'Процессор Intel — обычно Mac до 2021 года': ['Процесор Intel — зазвичай Mac до 2021 року', 'Intel processor — usually Macs before 2021'],
'Скоро': ['Незабаром', 'Soon'],
'Mac не даёт открыть Lyrqon. Что делать?': ['Mac не дає відкрити Lyrqon. Що робити?', 'My Mac won’t open Lyrqon. What do I do?'],
'Так macOS реагирует на новые программы. Нажми на Lyrqon правой кнопкой → «Открыть» → «Открыть». Или зайди в Системные настройки → Конфиденциальность и безопасность и нажми «Всё равно открыть».': ['Так macOS реагує на нові програми. Натисни на Lyrqon правою кнопкою → «Відкрити» → «Відкрити». Або зайди в Системні параметри → Приватність і безпека й натисни «Все одно відкрити».', 'That’s how macOS treats new apps. Right-click Lyrqon → Open → Open. Or go to System Settings → Privacy & Security and click “Open Anyway”.'],
'Есть ли версия для iPhone?': ['Чи є версія для iPhone?', 'Is there an iPhone version?'],
'ЗАПИСЬ': ['ЗАПИС', 'REC'],
'Задержка эха': ['Затримка ехо', 'Echo delay'],
'Закрыл окно, а музыка играет дальше. Приложение ждёт в трее.': ['Закрив вікно, а музика грає далі. Застосунок чекає в треї.', 'Close the window and the music keeps playing. The app waits in the tray.'],
'Закрыть': ['Закрити', 'Close'],
'Записи': ['Записи', 'Recordings'],
'Записывать курсор': ['Записувати курсор', 'Record cursor'],
'Запись': ['Запис', 'Record'],
'Запись игровых моментов: мгновенный повтор по Alt+F10': ['Запис ігрових моментів: миттєвий повтор на Alt+F10', 'Game clip recorder: instant replay with Alt+F10'],
'Запись сохранена': ['Запис збережено', 'Recording saved'],
'Запиши фразу с эффектом и отправь другу.': ['Запиши фразу з ефектом і надішли другові.', 'Record a phrase with an effect and send it to a friend.'],
'Запиши фразу с эффектом и отправь её другу.': ['Запиши фразу з ефектом і надішли її другові.', 'Record a phrase with an effect and send it to a friend.'],
'Запускать вместе с Windows': ['Запускати разом із Windows', 'Start with Windows'],
'Звук при сохранении': ['Звук під час збереження', 'Sound on save'],
'Звук системы': ['Звук системи', 'System sound'],
'Звуки': ['Звуки', 'Sounds'],
'Звуки 1–8': ['Звуки 1–8', 'Sounds 1–8'],
'Здоровье · Патроны': ['Здоров’я · Набої', 'Health · Ammo'],
'Играй и жми Alt+F10': ['Грай і тисни Alt+F10', 'Play and press Alt+F10'],
'Играть': ['Грати', 'Play'],
'Играть волну': ['Грати хвилю', 'Play the wave'],
'Инопланетянин': ['Прибулець', 'Alien'],
'Интерактивное демо Lyrqon': ['Інтерактивне демо Lyrqon', 'Interactive Lyrqon demo'],
'Интерактивное демо Ly-Wave': ['Інтерактивне демо Ly-Wave', 'Interactive Ly-Wave demo'],
'Интерактивное демо Lyxx': ['Інтерактивне демо Lyxx', 'Interactive Lyxx demo'],
'КЛИП': ['КЛІП', 'CLIP'],
'Как NVIDIA ShadowPlay, только проще': ['Як NVIDIA ShadowPlay, тільки простіше', 'Like NVIDIA ShadowPlay, only simpler'],
'Как включить в Discord?': ['Як увімкнути в Discord?', 'How do I use it in Discord?'],
'Как долго затухают повторы': ['Як довго згасають повтори', 'How long the repeats fade'],
'Как открыть плеер в игре?': ['Як відкрити плеєр у грі?', 'How do I open the player in a game?'],
'Как работает': ['Як працює', 'How it works'],
'Как это работает': ['Як це працює', 'How it works'],
'Качество': ['Якість', 'Quality'],
'Клавишу можно назначить любую в настройках': ['Клавішу можна призначити будь-яку в налаштуваннях', 'Set any key you like in settings'],
'Клип': ['Кліп', 'Clip'],
'Клип сразу появится в разделе «Клипы».': ['Кліп одразу з’явиться в розділі «Кліпи».', 'The clip shows up in Clips right away.'],
'Клипы': ['Кліпи', 'Clips'],
'Кнопка «Добавить в плейлист» есть у каждого трека, из любого источника.': ['Кнопка «Додати в плейлист» є в кожного треку, з будь-якого джерела.', 'Every track has an “Add to playlist” button, from any source.'],
'Кодек': ['Кодек', 'Codec'],
'Кодирует на видеокарте: H264, H265 или AV1, до 120 FPS.': ['Кодує на відеокарті: H264, H265 або AV1, до 120 FPS.', 'Encodes on your GPU: H264, H265 or AV1, up to 120 FPS.'],
'Короткий сигнал, когда клип сохранён': ['Короткий сигнал, коли кліп збережено', 'A short beep when a clip is saved'],
'Крути что угодно: изменения применяются к голосу сразу.': ['Крути що завгодно: зміни застосовуються до голосу одразу.', 'Tweak anything: changes apply to your voice instantly.'],
'Курсор': ['Курсор', 'Cursor'],
'Лазер': ['Лазер', 'Laser'],
'Мгновенный повтор': ['Миттєвий повтор', 'Instant replay'],
'Меняй голос в играх и Discord: эффекты, звуки, эквалайзер': ['Змінюй голос в іграх і Discord: ефекти, звуки, еквалайзер', 'Change your voice in games and Discord: effects, sounds, EQ'],
'Металл и гул': ['Метал і гул', 'Metal and hum'],
'Металлическая кольцевая модуляция': ['Металева кільцева модуляція', 'Metallic ring modulation'],
'Микрофон': ['Мікрофон', 'Mic'],
'Микрофон и звук игры': ['Мікрофон і звук гри', 'Mic and game sound'],
'Мини-панель': ['Міні-панель', 'Mini panel'],
'Мини-панель Lyxx поверх игры': ['Міні-панель Lyxx поверх гри', 'Lyxx mini panel over a game'],
'Мини-панель в игре': ['Міні-панель у грі', 'In-game mini panel'],
'Мини-панель прямо в игре': ['Міні-панель просто в грі', 'A mini panel right in your game'],
'Мини-плеер поверх любой игры по горячей клавише Alt+B.': ['Міні-плеєр поверх будь-якої гри на гарячій клавіші Alt+B.', 'A mini player over any game with the Alt+B hotkey.'],
'Миша': ['Міша', 'Misha'],
'Можно поменять горячие клавиши?': ['Можна змінити гарячі клавіші?', 'Can I change the hotkeys?'],
'Можно слышать себя?': ['Можна чути себе?', 'Can I hear myself?'],
'Монетка': ['Монетка', 'Coin'],
'Моя волна': ['Моя хвиля', 'My Wave'],
'Музыка из Spotify, YouTube Music и SoundCloud в одном окне': ['Музика зі Spotify, YouTube Music і SoundCloud в одному вікні', 'Music from Spotify, YouTube Music and SoundCloud in one window'],
'На iPhone? Открой': ['На iPhone? Відкрий', 'On iPhone? Open the'],
'Нажми': ['Натисни', 'Press'],
'Нажми Alt+B во время игры. Клавишу можно поменять в настройках Lyrqon.': ['Натисни Alt+B під час гри. Клавішу можна змінити в налаштуваннях Lyrqon.', 'Press Alt+B while playing. You can change the key in Lyrqon settings.'],
'Нажми горячую клавишу, и поверх игры появится мини-плеер. Нажмёшь ещё раз — он исчезнет.': ['Натисни гарячу клавішу, і поверх гри з’явиться міні-плеєр. Натиснеш ще раз — він зникне.', 'Press the hotkey and a mini player appears over the game. Press it again and it’s gone.'],
'Нажми на голос — он сразу включится.': ['Натисни на голос — він одразу ввімкнеться.', 'Tap a voice — it turns on right away.'],
'Назад': ['Назад', 'Previous'],
'Накладывает голос, эффекты и звуки': ['Накладає голос, ефекти й звуки', 'Adds the voice, effects and sounds'],
'Настройки': ['Налаштування', 'Settings'],
'Начать запись': ['Почати запис', 'Start recording'],
'Не нужно держать открытыми браузер, Spotify и SoundCloud одновременно. Подключил аккаунты, и всё играет из одного места.': ['Не потрібно тримати відкритими браузер, Spotify і SoundCloud одночасно. Підключив акаунти — і все грає з одного місця.', 'No need to keep a browser, Spotify and SoundCloud open at once. Connect your accounts and everything plays from one place.'],
'Не тормозит игру': ['Не гальмує гру', 'No game lag'],
'Не успел записать? Откати назад': ['Не встиг записати? Відкоти назад', 'Missed the moment? Roll it back'],
'Нет. Подключай только те сервисы, которыми пользуешься. Можно начать хоть с одного.': ['Ні. Підключай тільки ті сервіси, якими користуєшся. Можна почати хоч з одного.', 'No. Connect only the services you use. You can start with just one.'],
'Низкая середина': ['Низька середина', 'Low mids'],
'Низко и страшно': ['Низько і страшно', 'Low and scary'],
'Низко — гудение, высоко — инопланетно': ['Низько — гудіння, високо — інопланетно', 'Low — humming, high — alien'],
'Ничего не нужно включать заранее. Lyxx держит в памяти последние минуты, а на диск сохраняет только то, что ты сам отметил.': ['Нічого не потрібно вмикати заздалегідь. Lyxx тримає в пам’яті останні хвилини, а на диск зберігає тільки те, що ти сам позначив.', 'Nothing to turn on in advance. Lyxx keeps the last minutes in memory and saves to disk only what you mark.'],
'Ночной': ['Нічний', 'Night'],
'Ночной микс': ['Нічний мікс', 'Night mix'],
'Ночь': ['Ніч', 'Night'],
'Нужен ли аккаунт в каждом сервисе?': ['Чи потрібен акаунт у кожному сервісі?', 'Do I need an account for every service?'],
'Общий с друзьями': ['Спільний із друзями', 'Shared with friends'],
'Общий уровень на выходе': ['Загальний рівень на виході', 'Overall output level'],
'Обычная запись': ['Звичайний запис', 'Regular recording'],
'Обычный': ['Звичайний', 'Flat'],
'Оверлей': ['Оверлей', 'Overlay'],
'Оверлей Lyrqon поверх игры': ['Оверлей Lyrqon поверх гри', 'Lyrqon overlay over a game'],
'Оверлей в игре': ['Оверлей у грі', 'In-game overlay'],
'Огромный бас': ['Величезний бас', 'Huge bass'],
'Один плеер вместо трёх вкладок': ['Один плеєр замість трьох вкладок', 'One player instead of three tabs'],
'Один установщик, без лишних программ в комплекте.': ['Один інсталятор, без зайвих програм у комплекті.', 'One installer, no bundled extras.'],
'Один файл, без лишних программ в комплекте.': ['Один файл, без зайвих програм у комплекті.', 'One file, no bundled extras.'],
'Окно Lyrqon живое — потыкай': ['Вікно Lyrqon живе — поклацай', 'The Lyrqon window is live — try it'],
'Окно живое — выбери голос, а в «Звуках» понажимай кнопки': ['Вікно живе — обери голос, а в «Звуках» поклацай кнопки', 'The window is live — pick a voice, and tap the buttons in Sounds'],
'Окно живое — нажми «Сохранить» или Alt+F10': ['Вікно живе — натисни «Зберегти» або Alt+F10', 'The window is live — press Save or Alt+F10'],
'Остановить запись': ['Зупинити запис', 'Stop recording'],
'От 1 до 15 минут — сколько держать в памяти.': ['Від 1 до 15 хвилин — скільки тримати в пам’яті.', 'From 1 to 15 minutes — how much to keep in memory.'],
'Отдельная дорожка микрофона': ['Окрема доріжка мікрофона', 'Separate mic track'],
'Lyxx бесплатный?': ['Lyxx безкоштовний?', 'Is Lyxx free?'],
'Lyxx для Windows': ['Lyxx для Windows', 'Lyxx for Windows'],
'Lyxx тихо пишет последние минуты игры в фоне. Случилось что-то эпичное — жми': ['Lyxx тихо записує останні хвилини гри у фоні. Сталося щось епічне — тисни', 'Lyxx quietly records the last minutes of your game in the background. Something epic happened? Press'],
'Lyxx — бесплатная программа для записи игр на Windows.': ['Lyxx — безкоштовна програма для запису ігор на Windows.', 'Lyxx is a free game recorder for Windows.'],
'Lyxx — программа для записи игровых моментов на ПК. Мгновенный повтор последних минут по Alt+F10, запись, мини-панель в игре, 60 FPS и H264.': ['Lyxx — програма для запису ігрових моментів на ПК. Миттєвий повтор останніх хвилин на Alt+F10, запис, міні-панель у грі, 60 FPS і H264.', 'Lyxx is a game clip recorder for PC. Instant replay of the last minutes with Alt+F10, recording, an in-game mini panel, 60 FPS and H264.'],
'Lyxx — скачать': ['Lyxx — завантажити', 'Lyxx — download'],
'Откатить': ['Відкотити', 'Replay'],
'Открой настройки Discord → «Голос и видео» и в поле «Устройство ввода» выбери виртуальный микрофон Ly-Wave.': ['Відкрий налаштування Discord → «Голос і відео» і в полі «Пристрій вводу» обери віртуальний мікрофон Ly-Wave.', 'Open Discord settings → Voice & Video, and under Input Device pick the Ly-Wave virtual mic.'],
'Открыть меню приложений': ['Відкрити меню застосунків', 'Open the apps menu'],
'Ощущение зала или пещеры': ['Відчуття зали чи печери', 'A hall or cave feel'],
'Пауза, следующий трек и громкость прямо поверх игры': ['Пауза, наступний трек і гучність просто поверх гри', 'Pause, next track and volume right over the game'],
'Перегруз': ['Перевантаження', 'Distortion'],
'Переключай треки, не выходя из игры': ['Перемикай треки, не виходячи з гри', 'Switch tracks without leaving the game'],
'Перемешать': ['Перемішати', 'Shuffle'],
'Пещера': ['Печера', 'Cave'],
'Пишет голос и звук системы. Микрофон выключается одной клавишей Alt+M.': ['Записує голос і звук системи. Мікрофон вимикається однією клавішею Alt+M.', 'Records your voice and system sound. Mute the mic with one key, Alt+M.'],
'Пласт': ['Пласт', 'Plast'],
'Плейлисты Lyrqon': ['Плейлисти Lyrqon', 'Lyrqon playlists'],
'По умолчанию': ['За замовчуванням', 'Default'],
'Повтор': ['Повтор', 'Repeat'],
'Повтор пишется в фоне — жми': ['Повтор записується у фоні — тисни', 'The replay records in the background — press'],
'Повтор пишется сразу после включения ПК': ['Повтор записується одразу після ввімкнення ПК', 'The replay starts recording as soon as your PC is on'],
'Подавление шума': ['Шумозаглушення', 'Noise suppression'],
'Подключи сервисы': ['Підключи сервіси', 'Connect your services'],
'Подстрой тембр голоса под свой микрофон.': ['Налаштуй тембр голосу під свій мікрофон.', 'Tune your voice tone to your mic.'],
'Подстрой тембр под свой микрофон: больше баса или чёткости.': ['Налаштуй тембр під свій мікрофон: більше басу чи чіткості.', 'Tune the tone to your mic: more bass or more clarity.'],
'Показывать мышь на записи': ['Показувати мишу на записі', 'Show the mouse in recordings'],
'Поп': ['Поп', 'Pop'],
'Последние клипы': ['Останні кліпи', 'Recent clips'],
'Последние минуты игры всегда в памяти. Одно нажатие — и они на диске. Длину отката выбираешь сам, до 15 минут.': ['Останні хвилини гри завжди в пам’яті. Одне натискання — і вони на диску. Довжину відкату обираєш сам, до 15 хвилин.', 'The last minutes of play are always in memory. One press and they’re on disk. You choose the replay length, up to 15 minutes.'],
'Почти незаметно: видео кодирует видеокарта, а повтор хранится в памяти, пока ты его не сохранишь.': ['Майже непомітно: відео кодує відеокарта, а повтор зберігається в пам’яті, доки ти його не збережеш.', 'Barely at all: your GPU encodes the video, and the replay stays in memory until you save it.'],
'Предыдущий голос': ['Попередній голос', 'Previous voice'],
'Привет': ['Привіт', 'Hi'],
'Привет, это робот': ['Привіт, це робот', 'Hi, this is a robot'],
'Приложения': ['Застосунки', 'Apps'],
'Пример настроек — в приложении их больше.': ['Приклад налаштувань — у застосунку їх більше.', 'Sample settings — the app has more.'],
'Работает в играх?': ['Працює в іграх?', 'Does it work in games?'],
'Работает в фоне из трея и не мешает игре': ['Працює у фоні з трею і не заважає грі', 'Runs in the background from the tray and stays out of your game'],
'Расстояние между повторами': ['Відстань між повторами', 'Time between repeats'],
'Рация': ['Рація', 'Radio'],
'Реверберация': ['Реверберація', 'Reverb'],
'Робот': ['Робот', 'Robot'],
'Рок': ['Рок', 'Rock'],
'Саундпад': ['Саундпад', 'Soundboard'],
'Саундпад: звуки идут прямо в микрофон. Тут они играют в колонки — нажимай.': ['Саундпад: звуки йдуть просто в мікрофон. Тут вони грають у колонки — натискай.', 'Soundboard: sounds go straight into your mic. Here they play through your speakers — tap away.'],
'Сбросить': ['Скинути', 'Reset'],
'Сбросить к пресету': ['Скинути до пресету', 'Reset to preset'],
'Северный ветер': ['Північний вітер', 'North Wind'],
'Сервисы': ['Сервіси', 'Services'],
'Середина': ['Середина', 'Mids'],
'Сигнал': ['Сигнал', 'Signal'],
'Сильно ли он грузит компьютер?': ['Чи сильно він навантажує комп’ютер?', 'Does it slow down my PC?'],
'Скачай и установи': ['Завантаж і встанови', 'Download and install'],
'Скачай установщик': ['Завантаж інсталятор', 'Download the installer'],
'Скачать': ['Завантажити', 'Download'],
'Скачать для Windows': ['Завантажити для Windows', 'Download for Windows'],
'Сколько повторов слышно': ['Скільки повторів чутно', 'How many repeats you hear'],
'Следующий голос': ['Наступний голос', 'Next voice'],
'Слушать': ['Слухати', 'Listen'],
'Слышать себя': ['Чути себе', 'Hear myself'],
'Смешные звуки прямо в микрофон по горячей клавише.': ['Смішні звуки просто в мікрофон на гарячій клавіші.', 'Funny sounds straight into your mic on a hotkey.'],
'Смотри, что слушают друзья, и собирайте общие плейлисты.': ['Дивись, що слухають друзі, і збирайте спільні плейлисти.', 'See what your friends are listening to and build shared playlists.'],
'Собери свой плейлист': ['Збери свій плейлист', 'Build your playlist'],
'Сообщение для тимы': ['Повідомлення для тіми', 'Message for the squad'],
'Сохранить мгновенный повтор': ['Зберегти миттєвий повтор', 'Save instant replay'],
'Сохранить повтор': ['Зберегти повтор', 'Save replay'],
'Спокойно': ['Спокійно', 'Chill'],
'Странно и звонко': ['Дивно і дзвінко', 'Weird and ringing'],
'Супер бас': ['Супер бас', 'Super bass'],
'Твой голос': ['Твій голос', 'Your voice'],
'Твой микрофон': ['Твій мікрофон', 'Your mic'],
'Тихо живёт в трее': ['Тихо живе в треї', 'Lives quietly in the tray'],
'Тонкие эффекты': ['Тонкі ефекти', 'Fine-tuned effects'],
'Трек из YouTube, следом из SoundCloud, потом из Spotify — всё в одном плейлисте.': ['Трек із YouTube, слідом із SoundCloud, потім зі Spotify — усе в одному плейлисті.', 'A track from YouTube, then SoundCloud, then Spotify — all in one playlist.'],
'Ты здесь': ['Ти тут', 'You are here'],
'Удобно для монтажа': ['Зручно для монтажу', 'Handy for editing'],
'Усиление громкости до 200% и пресеты: бас буст, супер бас, рок, вокал, ночной и другие.': ['Посилення гучності до 200% і пресети: бас буст, супер бас, рок, вокал, нічний та інші.', 'Volume boost up to 200% and presets: bass boost, super bass, rock, vocals, night and more.'],
'Установка за минуту': ['Встановлення за хвилину', 'Set up in a minute'],
'Устройства ввода и вывода.': ['Пристрої вводу й виводу.', 'Input and output devices.'],
'Утро': ['Ранок', 'Morning'],
'Фейл': ['Фейл', 'Fail'],
'Хвост эха': ['Хвіст ехо', 'Echo tail'],
'Хип-хоп': ['Хіп-хоп', 'Hip-hop'],
'Хрип и грязь, как у мегафона': ['Хрип і бруд, як у мегафона', 'Grit and crunch, like a megaphone'],
'Частота робота': ['Частота робота', 'Robot frequency'],
'Частоты': ['Частоти', 'Frequencies'],
'Что умеет': ['Що вміє', 'What it does'],
'Шипит как радио': ['Шипить як радіо', 'Hisses like a radio'],
'Эквалайзер': ['Еквалайзер', 'Equalizer'],
'Эквалайзер на 10 полос': ['Еквалайзер на 10 смуг', '10-band equalizer'],
'Электроника': ['Електроніка', 'Electronic'],
'Энергия': ['Енергія', 'Energy'],
'Это обычное предупреждение SmartScreen для новых программ. Нажми «Подробнее» → «Выполнить в любом случае».': ['Це звичайне попередження SmartScreen для нових програм. Натисни «Докладніше» → «Однаково запустити».', 'It’s a normal SmartScreen warning for new apps. Click “More info” → “Run anyway”.'],
'Эффект включён': ['Ефект увімкнено', 'Effect on'],
'Эффект выключен': ['Ефект вимкнено', 'Effect off'],
'Эффекты': ['Ефекти', 'Effects'],
'Эхо': ['Ехо', 'Echo'],
'Эхо и простор': ['Ехо і простір', 'Echo and space'],
'в Safari.': ['в Safari.', 'in Safari.'],
'веб-версию Lyrqon': ['веб-версію Lyrqon', 'Lyrqon web version'],
'до 15 минут': ['до 15 хвилин', 'up to 15 minutes'],
'из всех сервисов': ['з усіх сервісів', 'from all services'],
'максимальный откат': ['максимальний відкат', 'max replay'],
'по умолчанию': ['за замовчуванням', 'by default'],
'по умолчанию, можно поменять': ['за замовчуванням, можна змінити', 'by default, can be changed'],
'сейчас слушают': ['зараз слухають', 'listening now'],
'чтобы сохранить': ['щоб зберегти', 'to save'],
'— снизу появится лёгкая панель: откатить, начать запись или выключить микрофон. Игру сворачивать не нужно.': ['— знизу з’явиться легка панель: відкотити, почати запис або вимкнути мікрофон. Гру згортати не потрібно.', '— a light panel appears at the bottom: replay, start recording or mute the mic. No need to minimize the game.'],
'М': ['М', 'M'], 'А': ['А', 'A'], 'Д': ['Д', 'D']
};

const UNITS = { 'дБ': ['дБ', 'dB'], 'пт': ['пт', 'st'], 'Гц': ['Гц', 'Hz'], 'кГц': ['кГц', 'kHz'], 'мс': ['мс', 'ms'], 'МБ': ['МБ', 'MB'], 'мин': ['хв', 'min'] };
const plural = (n, en) => en ? (n === 1 ? 'track' : 'tracks') : (n % 10 === 1 && n % 100 !== 11 ? 'трек' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'треки' : 'треків'));
let lang = 'uk', k = 0;
const T = s => (D[s] ? D[s][k] : null);
const RULES = [
  [/^([+-]?\d+(?:\.\d+)?) (дБ|пт|Гц|кГц|мс|МБ|мин)$/, m => m[1] + ' ' + UNITS[m[2]][k]],
  [/^Повтор активен · (\d+) мин$/, m => [`Повтор активний · ${m[1]} хв`, `Replay on · ${m[1]} min`][k]],
  [/^Повтор · (\d+) мин$/, m => [`Повтор · ${m[1]} хв`, `Replay · ${m[1]} min`][k]],
  [/^последние (\d+) мин · Alt\+F10$/, m => [`останні ${m[1]} хв · Alt+F10`, `last ${m[1]} min · Alt+F10`][k]],
  [/^Сохранено: последние (\d+) мин$/, m => [`Збережено: останні ${m[1]} хв`, `Saved: last ${m[1]} min`][k]],
  [/^Идёт запись · (.+)$/, m => [`Йде запис · ${m[1]}`, `Recording · ${m[1]}`][k]],
  [/^Версия (.+)$/, m => [`Версія ${m[1]}`, `Version ${m[1]}`][k]],
  [/^(Вчера|Сегодня), (.+)$/, m => ({ 'Вчера': ['Учора', 'Yesterday'], 'Сегодня': ['Сьогодні', 'Today'] })[m[1]][k] + ', ' + m[2].replace(/МБ/, UNITS['МБ'][k])],
  [/^В эфире · (.+)$/, m => [`В ефірі · `, `On air · `][k] + (m[1] === 'без эффекта' ? ['без ефекту', 'no effect'][k] : (T(m[1]) || m[1]))],
  [/^(\d+) трека? · (.+)$/, m => `${m[1]} ${plural(+m[1], k === 1)} · ${m[2]}`],
  [/^(.+) — (.+)$/, m => (T(m[1]) && T(m[2])) ? T(m[1]) + ' — ' + T(m[2]) : (T(m[1]) && /^[A-Za-z0-9 ]+$/.test(m[2])) ? T(m[1]) + ' — ' + m[2] : null]
];
const tr = s => {
  if (lang === 'ru') return s;
  const core = s.trim(); if (!core || !/[А-Яа-яЁё]/.test(core)) return s;
  let r = T(core);
  if (r == null) for (const [re, f] of RULES) { const m = core.match(re); if (m) { r = f(m); if (r != null) break; } }
  if (r == null) return s;
  return s.slice(0, s.indexOf(core)) + r + s.slice(s.indexOf(core) + core.length);
};
const TX = new WeakMap(), AT = new WeakMap(), ATTRS = ['aria-label', 'title', 'alt', 'placeholder'];
const doText = n => {
  const p = n.parentElement; if (!p || p.closest('script,style,.lang-sw')) return;
  let st = TX.get(n); if (!st || n.data !== st.out) st = { orig: n.data };
  st.out = tr(st.orig); TX.set(n, st); if (n.data !== st.out) n.data = st.out;
};
const doAttrs = el => {
  if (el.closest && el.closest('.lang-sw')) return;
  let m = AT.get(el); if (!m) AT.set(el, m = {});
  for (const a of ATTRS) {
    if (!el.hasAttribute(a)) continue;
    const v = el.getAttribute(a); let st = m[a]; if (!st || v !== st.out) st = { orig: v };
    st.out = tr(st.orig); m[a] = st; if (v !== st.out) el.setAttribute(a, st.out);
  }
};
const walk = root => {
  if (root.nodeType === 3) return doText(root);
  if (root.nodeType !== 1) return;
  doAttrs(root);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n; while ((n = w.nextNode())) n.nodeType === 3 ? doText(n) : doAttrs(n);
};
const meta = { title: document.title, desc: document.querySelector('meta[name=description]')?.content };
const apply = () => {
  k = lang === 'en' ? 1 : 0;
  document.documentElement.lang = lang;
  document.title = tr(meta.title);
  const md = document.querySelector('meta[name=description]'); if (md && meta.desc) md.content = tr(meta.desc);
  walk(document.body);
  document.querySelectorAll('.lang-sw [data-l]').forEach(b => b.setAttribute('aria-checked', b.dataset.l === lang));
  const cur = document.querySelector('.lang-sw .cur'); if (cur) cur.textContent = { uk: 'UA', ru: 'RU', en: 'EN' }[lang];
};
new MutationObserver(list => {
  for (const r of list) {
    if (r.type === 'childList') r.addedNodes.forEach(walk);
    else if (r.type === 'characterData') doText(r.target);
    else if (r.type === 'attributes') doAttrs(r.target);
  }
}).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });

// переключатель в шапке
const css = document.createElement('style');
css.textContent = `
.lang-sw{position:relative;flex:none;margin-left:auto;font-family:Manrope,system-ui,sans-serif}
nav ul + .lang-sw{margin-left:0}
.lang-sw>button{display:flex;align-items:center;gap:7px;height:40px;padding:0 12px;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.06);color:#f2f2f4;font:700 14px Manrope,system-ui,sans-serif;cursor:pointer}
.lang-sw>button:hover{background:rgba(255,255,255,.12)}
.lang-sw>button:focus-visible,.lang-sw li button:focus-visible{outline:2px solid #fff;outline-offset:2px}
.lang-sw ul{position:absolute;right:0;top:calc(100% + 8px);display:none;list-style:none;margin:0;padding:6px;min-width:170px;border-radius:14px;background:#17171c;border:1px solid rgba(255,255,255,.1);box-shadow:0 20px 50px rgba(0,0,0,.5);z-index:50}
.lang-sw.open ul{display:block}
.lang-sw li button{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:42px;padding:0 12px;border:0;border-radius:10px;background:none;color:#f2f2f4;font:600 15px Manrope,system-ui,sans-serif;cursor:pointer;text-align:left}
.lang-sw li button:hover{background:rgba(255,255,255,.07)}
.lang-sw li button[aria-checked=true]::after{content:"";width:8px;height:8px;border-radius:50%;background:#f2f2f4}
nav .in>.btn.dl{margin-left:0}
@media(max-width:760px){.lang-sw{margin-left:auto}}
@media(max-width:430px){nav .logo{font-size:0;gap:0}nav .in{gap:10px}}`;
document.head.appendChild(css);
const sw = document.createElement('div');
sw.className = 'lang-sw';
sw.innerHTML = `<button type="button" aria-haspopup="true" aria-expanded="false" aria-label="Мова / Язык / Language"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg><span class="cur">UA</span></button>
<ul role="menu"><li><button type="button" role="menuitemradio" data-l="uk">Українська</button></li><li><button type="button" role="menuitemradio" data-l="ru">Русский</button></li><li><button type="button" role="menuitemradio" data-l="en">English</button></li></ul>`;
const bar = document.querySelector('nav .in');
if (bar) { const dl = bar.querySelector('.btn.dl'); bar.insertBefore(sw, dl || null); }
const open = v => { sw.classList.toggle('open', v); sw.firstElementChild.setAttribute('aria-expanded', v); };
sw.firstElementChild.addEventListener('click', e => { e.stopPropagation(); open(!sw.classList.contains('open')); });
sw.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => {
  lang = b.dataset.l; try { localStorage.setItem('lyrqon-lang', lang); } catch (e) {}
  open(false); apply();
}));
addEventListener('click', e => { if (!sw.contains(e.target)) open(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });

try { const s = localStorage.getItem('lyrqon-lang'); if (s === 'ru' || s === 'en' || s === 'uk') lang = s; } catch (e) {}
apply();
}
