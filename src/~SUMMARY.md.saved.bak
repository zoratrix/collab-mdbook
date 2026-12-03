# Модуль А. Методичка для ученика

Это пошаговое руководство: что делать, что писать и что это значит. В конце — готовый
модуль А: пульт оператора роботизированной ячейки.

## Что должно получиться

Окно с шестью кнопками управления, джойстиками Move L и Move J, таблицами телеметрии,
журналом событий с временем и таблицей статистики. Всё это пишет логи в файл и меняет
цвет индикатора при смене состояния.

## Что понадобится

| Что | Как поставить |
|---|---|
| Python 3.10 или новее | python.org |
| PyQt5 | `pip install PyQt5` |
| Qt Designer | ставится вместе с PyQt5-tools или уже есть на компьютере |

Проверить, что всё встало:

```
python -c "import PyQt5; print('ok')"
```

## Как устроена папка

```
module_A/
├─ app.py            главный файл, всё окно и вся логика
├─ robot.py          робот (сначала игрушечный, потом настоящий)
├─ config.py         настройки: какой робот, какие категории
├─ check_ui.py       проверка формы (пригодится, если что-то падает)
└─ ui/
   └─ mainwindow.ui  форма, нарисованная в Qt Designer
```

## Три правила

1. **Пиши руками.** Не копируй из методички целиком — набирай сам. Пальцы запоминают
   синтаксис лучше, чем глаза.
2. **Запускай после каждого шага.** Не пиши 50 строк, а потом ищи ошибку.
3. **Если упало — читай последнюю строку ошибки.** Там написано, что не так и в какой строке.
   `AttributeError: 'NoneType' object has no attribute 'setText'` — значит виджета с таким
   именем нет в форме.

---

# Занятие 1. Первое окно

**Что получится:** окно с двумя кнопками, которые меняют друг друга.

**Новые слова:** приложение, окно, виджет, сигнал, слот.

## Шаг 1. Создай файл

Создай папку `module_A` и в ней файл `app.py`.

## Шаг 2. Напиши это

```python
import sys
from PyQt5.QtWidgets import QApplication, QMainWindow, QPushButton


class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Пульт оператора")
        self.resize(800, 600)

        self.btn_on = QPushButton("Вкл", self)
        self.btn_on.move(20, 20)
        self.btn_on.clicked.connect(self.on_power_on)

        self.btn_off = QPushButton("Выкл", self)
        self.btn_off.move(140, 20)
        self.btn_off.clicked.connect(self.on_power_off)

    def on_power_on(self):
        print("включено")
        self.btn_on.setText("Выкл")

    def on_power_off(self):
        print("выключено")
        self.btn_on.setText("Вкл")


app = QApplication(sys.argv)
window = MainWindow()
window.show()
sys.exit(app.exec_())
```

## Шаг 3. Запусти

```
python app.py
```

Должно открыться окно. Нажми кнопку — в консоли появится «включено», а подпись кнопки
сменится на «Выкл».

## Что это значит

- `QApplication` — само приложение. Оно одно на всю программу.
- `app.exec_()` — бесконечный цикл, который ждёт нажатий. Без него окно мигнёт и закроется.
- `QMainWindow` — окно. `self` в конструкторе — это и есть окно.
- `QPushButton("Вкл", self)` — кнопка, `self` значит «положи её в окно».
- `clicked` — **сигнал**: кнопка кричит «меня нажали».
- `connect(self.on_power_on)` — **слот**: кому кричать. Это и есть сигналы и слоты —
  главная идея Qt. Один кричит, другой слушает.

## Проверь себя

- [ ] окно открывается
- [ ] кнопка реагирует
- [ ] подпись меняется

## Если не работает

| Симптом | Причина |
|---|---|
| окно мигнуло и закрылось | забыл `app.exec_()` |
| `ModuleNotFoundError: PyQt5` | не установлен PyQt5 |
| кнопки нет | забыл `self` вторым аргументом |

## Дома

Сделай пять кнопок в ряд. Каждая при нажатии печатает своё название.

---

# Занятие 2. Форма в Qt Designer

**Что получится:** форма, которая не разваливается при растяжении окна.

**Новые слова:** виджет, layout, `objectName`, файл `.ui`.

Рисовать форму кодом (`move(20, 20)`) — мучение. Поэтому есть Qt Designer: ты рисуешь мышкой,
получается файл `.ui`, а программа его загружает.

## Шаг 1. Открой Designer

Запусти Qt Designer. Выбери **Main Window** (не Widget!) и нажми «Создать».

## Шаг 2. Положи виджеты

Из панели слева перетащи на форму:

- 6 кнопок `Push Button`
- 2 `Radio Button`
- 1 `Label` — для состояния
- 1 `Label` — для индикатора (пока просто серый квадрат)
- 1 `Plain Text Edit` — для журнала

Расположи примерно так:

```
[Вкл] [Выкл] [Пауза] [Экстренное торможение] [Возврат на старт] [Ручной режим]
Состояние: [ Выключен ]
[ ■ ]                                   ┌──────────────────────────┐
○ Move L   ○ Move J                     │ журнал                   │
                                        └──────────────────────────┘
```

## Шаг 3. Расставь имена

Это самый важный шаг. Нажми на виджет и в правой панели, в самом верху, найди **objectName**.
Переименуй:

| Виджет | objectName | text |
|---|---|---|
| кнопка | `btn_on` | Вкл |
| кнопка | `btn_off` | Выкл |
| кнопка | `btn_pause` | Пауза |
| кнопка | `btn_estop` | Экстренное торможение |
| кнопка | `btn_home` | Возврат на старт |
| кнопка | `btn_manual` | Ручной режим |
| радиокнопка | `radio_cart` | Move L |
| радиокнопка | `radio_joint` | Move J |
| метка | `lbl_state` | Выключен |
| метка | `lbl_lamp` | (пусто) |
| текстовое поле | `txt_log` | (пусто) |

**Правило:** имя в Designer и имя в коде должны совпадать буква в букву. `btn_on` и `btn_On` —
это разные вещи.

## Шаг 4. Сделай layout

Выдели **все** виджеты (Ctrl+A) и нажми на панели сверху **Lay out in a Grid**.

Ничего не должно остаться «плавающим». Теперь растяни окно — элементы должны разъехаться
аккуратно, а не наехать друг на друга.

Для `txt_log` в свойствах поставь `readOnly` в true — чтобы нельзя было печатать в журнале.

## Шаг 5. Сохрани

`Файл → Сохранить как` → папка `ui` → имя `mainwindow.ui`.

## Шаг 6. Перепиши app.py

```python
import os
import sys
from PyQt5 import uic
from PyQt5.QtWidgets import QApplication, QMainWindow

BASE = os.path.dirname(os.path.abspath(__file__))


class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        uic.loadUi(os.path.join(BASE, "ui", "mainwindow.ui"), self)
        self.btn_on.clicked.connect(self.on_power_on)

    def on_power_on(self):
        print("включено")


app = QApplication(sys.argv)
window = MainWindow()
window.show()
sys.exit(app.exec_())
```

## Что это значит

- `uic.loadUi(путь, self)` — берёт файл `.ui` и делает из него виджеты внутри окна.
- После загрузки у окна появляются атрибуты с именами из Designer: `self.btn_on`,
  `self.lbl_state`, `self.txt_log`.
- `BASE` — папка, где лежит `app.py`. Нужна, чтобы `.ui` нашёлся, откуда бы программу ни запускали.
- `os.path.join` склеивает путь правильно для Windows и Linux.

## Проверь себя

- [ ] окно открывается, все элементы на месте
- [ ] при растяжении ничего не наезжает
- [ ] кнопка `btn_on` печатает «включено»

## Если не работает

| Симптом | Причина |
|---|---|
| `AttributeError: 'MainWindow' object has no attribute 'btn_on'` | в Designer имя другое |
| окно пустое | выбрал «Widget» вместо «Main Window» |
| `FileNotFoundError` | `.ui` лежит не в папке `ui` |

## Дома

Добавь в форму поле для пути к файлу (`Line Edit`, имя `edt_path`) и две кнопки
`btn_browse` («Обзор») и `btn_save` («Сохранить состояние»).

---

# Занятие 3. Интерфейс отвечает

**Что получится:** кнопки меняют надпись состояния и пишут в журнал — с временем.

**Новые слова:** `setText`, `appendPlainText`, `strftime`, f-строка.

## Шаг 1. Добавь в app.py импорт времени

```python
from datetime import datetime
```

## Шаг 2. Напиши функцию журнала

Добавь в класс `MainWindow`, сразу после `__init__`:

```python
    def log(self, message):
        line = "{} {}".format(datetime.now().strftime("%H:%M:%S"), message)
        self.txt_log.appendPlainText(line)
```

**Что это значит.** `datetime.now()` — текущее время. `strftime("%H:%M:%S")` превращает его
в строку «14:35:02». `format` подставляет время и сообщение в одну строку.

Время нужно в каждой строке. Без времени эксперты ставят половину баллов — это прямо
написано в критериях.

## Шаг 3. Оживи кнопки

Замени `on_power_on` и добавь остальные:

```python
    def on_power_on(self):
        self.state = "ON"
        self.lbl_state.setText("Включен")
        self.log("Робот включен")

    def on_power_off(self):
        self.state = "OFF"
        self.lbl_state.setText("Выключен")
        self.log("Робот выключен")

    def on_pause(self):
        self.lbl_state.setText("Пауза")
        self.log("Пауза")

    def on_estop(self):
        self.lbl_state.setText("Аварийная остановка")
        self.log("Аварийная остановка системы")

    def on_home(self):
        self.lbl_state.setText("Ожидает (стартовая позиция)")
        self.log("Робот на стартовой позиции")

    def on_manual(self):
        self.lbl_state.setText("В работе")
        self.log("Робот в режиме ручного управления")
```

## Шаг 4. Подключи их в `__init__`

```python
        self.btn_on.clicked.connect(self.on_power_on)
        self.btn_off.clicked.connect(self.on_power_off)
        self.btn_pause.clicked.connect(self.on_pause)
        self.btn_estop.clicked.connect(self.on_estop)
        self.btn_home.clicked.connect(self.on_home)
        self.btn_manual.clicked.connect(self.on_manual)
```

Строку `self.btn_on.clicked.connect(...)` из прошлого занятия удали, она теперь здесь.

## Проверь себя

- [ ] каждая кнопка меняет подпись состояния
- [ ] в журнале появляется строка с временем
- [ ] время настоящее

## Если не работает

| Симптом | Причина |
|---|---|
| `AttributeError` на `lbl_state` | имя метки в Designer другое |
| время вида `00:00:00` | использовал `strftime` без аргумента |

## Дома

Кнопка «Пауза» после нажатия должна называться «Пуск» и обратно. Это требование ТЗ:
подпись элемента меняется вместе с состоянием.

---

# Занятие 4. Таблица, которая живёт

**Что получится:** таблица телеметрии, которая обновляется сама 5 раз в секунду.

**Новые слова:** `QTableWidget`, `QTableWidgetItem`, `QTimer`.

## Шаг 1. Добавь в форму таблицы

В Designer перетащи два `Table Widget`:

| objectName | Где | Размер |
|---|---|---|
| `tbl_motors` | слева под джойстиками | 4 строки × 6 столбцов |
| `tbl_pose` | справа под журналом | 1 строка × 7 столбцов |

Размер строк и столбцов в Designer задавать не нужно — сделаем в коде. Снова выдели всё
и нажми **Lay out in a Grid**.

## Шаг 2. Импорты

```python
from PyQt5.QtCore import QTimer
from PyQt5.QtWidgets import (QAbstractItemView, QApplication, QMainWindow,
                             QTableWidgetItem)
```

## Шаг 3. Настрой таблицы в `__init__`

Добавь в конец `__init__`:

```python
        self.setup_tables()

        self.timer = QTimer(self)
        self.timer.timeout.connect(self.tick)
        self.timer.start(200)
```

И новый метод:

```python
    def setup_tables(self):
        t = self.tbl_motors
        t.setRowCount(4)
        t.setColumnCount(6)
        t.setVerticalHeaderLabels(["тики", "радианы", "градусы", "°C"])
        t.setHorizontalHeaderLabels(["J1", "J2", "J3", "J4", "J5", "J6"])
        t.setEditTriggers(QAbstractItemView.NoEditTriggers)

        p = self.tbl_pose
        p.setRowCount(1)
        p.setColumnCount(7)
        p.setVerticalHeaderLabels(["поза"])
        p.setHorizontalHeaderLabels(["X", "Y", "Z", "Rx", "Ry", "Rz", "схват"])
        p.setEditTriggers(QAbstractItemView.NoEditTriggers)
```

## Шаг 4. Напиши обновление

```python
    def tick(self):
        self.update_tables()

    def update_tables(self):
        values = [12.0, 34.0, 56.0, 78.0, 90.0, 12.0]
        for r in range(4):
            for c in range(6):
                text = "{:.1f}".format(values[c] + r * 10)
                self.set_cell(self.tbl_motors, r, c, text)

    @staticmethod
    def set_cell(table, row, col, text):
        item = table.item(row, col)
        if item is None:
            item = QTableWidgetItem()
            table.setItem(row, col, item)
        item.setText(text)
```

Числа пока выдуманные — на следующем занятии они станут настоящими.

## Что это значит

- `QTimer` — будильник. `start(200)` значит «срабатывай каждые 200 миллисекунд».
- `timeout.connect(self.tick)` — что делать при срабатывании.
- `set_cell` создаёт ячейку один раз и потом только меняет текст. Если создавать каждый раз
  заново, таблица будет мигать и тормозить.
- `@staticmethod` — метод, которому не нужен `self`, потому что он не трогает состояние окна.

## Проверь себя

- [ ] таблица заполняется сразу после запуска
- [ ] числа меняются 5 раз в секунду
- [ ] окно не замирает, кнопки нажимаются

## Если не работает

| Симптом | Причина |
|---|---|
| таблица пустая | забыл `self.timer.start(200)` |
| окно висит | в `tick` попал `time.sleep` — так нельзя |
| `TypeError` в `set_cell` | забыл `@staticmethod` |

## Дома

Добавь в `tbl_pose` вывод семи значений и подпись схвата «открыт» / «закрыт».
Пока тоже выдуманных.

# Занятие 5. Свой робот и джойстик Move L

**Что получится:** нажимаешь кнопку — координата в таблице растёт, отпускаешь — останавливается.

**Новые слова:** класс, метод, `pressed`, `released`.

Робота у нас нет, поэтому мы напишем своего. Не «понарошку», а по-настоящему: он будет
считать, куда сдвинулся схват. Класс — это просто коробка с данными и функциями.

## Шаг 1. Создай robot.py

```python
class ToyRobot:
    def __init__(self):
        self.xyz = [0.5, -0.13, 0.3]   # где схват, в метрах
        self.vc = [0.0] * 6            # заданная скорость по x, y, z
        self.tool = 0                  # 0 открыт, 1 закрыт

    def setCartesianVelocity(self, v):
        self.vc = list(v)
        return True

    def step(self, dt):
        for i in range(3):
            self.xyz[i] += self.vc[i] * dt

    def getToolPosition(self):
        return self.xyz + [0.0, 0.0, 0.0]

    def getToolState(self):
        return self.tool
```

**Что это значит.** Весь робот — это одна формула: `новое положение = старое + скорость × время`.
`step(0.2)` значит «прошло 0,2 секунды, сдвинься». Больше в этом классе ничего нет.

## Шаг 2. Добавь в форму кнопки

Шесть кнопок `Push Button`:

| objectName | text |
|---|---|
| `btn_xp` | X+ |
| `btn_xm` | X− |
| `btn_yp` | Y+ |
| `btn_ym` | Y− |
| `btn_zp` | Z+ |
| `btn_zm` | Z− |

Сложи их крестом, выдели всё и снова **Lay out in a Grid**.

## Шаг 3. Подключи робота

В `app.py`:

```python
from robot import ToyRobot
```

В `__init__` перед `setup_tables()`:

```python
        self.robot = ToyRobot()
```

## Шаг 4. Напиши джойстик

```python
CART_AXES = [("btn_xp", "btn_xm"), ("btn_yp", "btn_ym"), ("btn_zp", "btn_zm")]
```

Этот список — в самом верху файла, после импортов. В `__init__`:

```python
        for axis, (plus, minus) in enumerate(CART_AXES):
            getattr(self, plus).pressed.connect(lambda a=axis: self.jog_cart(a, +1))
            getattr(self, plus).released.connect(self.jog_stop)
            getattr(self, minus).pressed.connect(lambda a=axis: self.jog_cart(a, -1))
            getattr(self, minus).released.connect(self.jog_stop)
```

И методы:

```python
    def jog_cart(self, axis, sign):
        speed = [0.0] * 6
        speed[axis] = 0.1 * sign
        self.robot.setCartesianVelocity(speed)
        self.log("Текущая координата рабочего инструмента: " + self.pose_text())

    def jog_stop(self):
        self.robot.setCartesianVelocity([0.0] * 6)

    def pose_text(self):
        pose = self.robot.getToolPosition()
        return "({:.3f}, {:.3f}, {:.3f})".format(pose[0], pose[1], pose[2])
```

## Шаг 5. Пусть робот двигается

Замени `tick` и `update_tables`:

```python
    def tick(self):
        self.robot.step(0.2)
        self.update_tables()

    def update_tables(self):
        pose = self.robot.getToolPosition()
        values = list(pose[:6]) + [self.robot.getToolState()]
        for c, value in enumerate(values):
            text = "{:.3f}".format(value) if c < 6 else ("закрыт" if value else "открыт")
            self.set_cell(self.tbl_pose, 0, c, text)
```

## Что это значит

- `pressed` — «кнопку нажали и держат». `released` — «отпустили». Это не `clicked`!
- `clicked` срабатывает один раз после отпускания. А джойстик должен работать, **пока держишь**.
- `lambda a=axis: ...` — маленькая функция, которая запоминает, для какой оси создана.
  Без `a=axis` все шесть кнопок управляли бы последней осью.
- `getattr(self, plus)` — «взять у окна атрибут с таким именем». То же, что `self.btn_xp`,
  но имя берётся из списка.

## Проверь себя

- [ ] нажал X+ и держу — координата X растёт
- [ ] отпустил — рост остановился
- [ ] Y и Z работают так же
- [ ] в журнале появляется координата

## Если не работает

| Симптом | Причина |
|---|---|
| кнопка дёрнулась и встала | использовал `clicked` вместо `pressed` |
| все кнопки двигают одну ось | забыл `a=axis` в lambda |
| координата не меняется | не вызвал `self.robot.step(0.2)` в `tick` |

## Дома

Добавь в журнал координату и при отпускании кнопки тоже — по ТЗ координата пишется
«при начале и окончании перемещения».

---

# Занятие 6. Состояния и блокировки

**Что получится:** джойстики включаются только после кнопки «Ручной режим». Это главное
требование безопасности в модуле.

**Новые слова:** состояние, `setEnabled`, словарь.

## Зачем это нужно

Эксперт нажмёт «Ручной режим» и проверит: до этого джойстики должны быть серыми.
Если они работают сразу — половина баллов за блок безопасности теряется.

Состояние — это строка, в которой записано, что сейчас происходит с роботом.

## Шаг 1. Добавь в форму

Две кнопки, обе **checkable** (в свойствах поставь галочку `checkable`):

| objectName | text |
|---|---|
| `btn_gripper` | Схват: открыт |
| `btn_conveyor` | Конвейер: ВЫКЛ |

## Шаг 2. Напиши таблицу состояний

В начало `app.py`, после импортов:

```python
STATE_TEXT = {
    "OFF":          "Выключен",
    "AT_START":     "Ожидает (стартовая позиция)",
    "MANUAL_CART":  "В работе (Move L)",
    "PAUSED":       "Пауза",
    "ESTOP":        "Аварийная остановка",
}

ALLOWED = {
    "OFF":         ["btn_on"],
    "AT_START":    ["btn_off", "btn_home", "btn_manual", "btn_gripper", "btn_conveyor"],
    "MANUAL_CART": ["btn_off", "btn_home", "btn_pause", "btn_estop",
                    "btn_gripper", "btn_conveyor"],
    "PAUSED":      ["btn_off", "btn_pause", "btn_estop", "btn_home"],
    "ESTOP":       ["btn_off"],
}
```

`ALLOWED` читается по-русски: «в состоянии OFF доступна только кнопка btn_on».

## Шаг 3. Напиши apply_state

```python
    def apply_state(self):
        for name in ("btn_on", "btn_off", "btn_pause", "btn_estop", "btn_home",
                     "btn_manual", "btn_gripper", "btn_conveyor"):
            getattr(self, name).setEnabled(False)
        for name in ALLOWED[self.state]:
            getattr(self, name).setEnabled(True)

        cart = self.state == "MANUAL_CART"
        for plus, minus in CART_AXES:
            getattr(self, plus).setEnabled(cart)
            getattr(self, minus).setEnabled(cart)

        self.lbl_state.setText(STATE_TEXT[self.state])
```

Сначала всё выключаем, потом включаем то, что разрешено. Так нельзя забыть что-то запретить.

## Шаг 4. Перепиши обработчики

```python
    def on_power_on(self):
        self.robot.connect()
        self.robot.engage()
        self.log("Робот включен")
        self.robot.moveToInitialPose()
        self.state = "AT_START"
        self.log("Робот на стартовой позиции")
        self.apply_state()

    def on_power_off(self):
        self.stop_motion()
        self.robot.conveyer_stop()
        self.btn_conveyor.setChecked(False)
        self.state = "OFF"
        self.log("Робот выключен")
        self.apply_state()

    def on_home(self):
        self.stop_motion()
        self.robot.moveToInitialPose()
        self.state = "AT_START"
        self.log("Робот на стартовой позиции")
        self.apply_state()

    def on_manual(self):
        self.robot.manualCartMode()
        self.state = "MANUAL_CART"
        self.log("Робот в режиме ручного управления")
        self.apply_state()

    def on_pause(self):
        if self.state == "MANUAL_CART":
            self.stop_motion()
            self.state = "PAUSED"
            self.btn_pause.setText("Пуск")
            self.log("Пауза")
        elif self.state == "PAUSED":
            self.state = "MANUAL_CART"
            self.btn_pause.setText("Пауза")
            self.log("Работа возобновлена")
        self.apply_state()

    def on_estop(self):
        self.stop_motion()
        self.robot.stop()
        self.robot.conveyer_stop()
        self.btn_conveyor.setChecked(False)
        self.state = "ESTOP"
        self.btn_pause.setText("Пауза")
        self.log("Аварийная остановка системы")
        self.apply_state()

    def on_gripper(self, checked):
        if checked:
            self.robot.toolON()
            self.btn_gripper.setText("Схват: закрыт")
            self.log("Схват закрыт")
        else:
            self.robot.toolOFF()
            self.btn_gripper.setText("Схват: открыт")
            self.log("Схват открыт")

    def on_conveyor(self, checked):
        if checked:
            self.robot.conveyer_start()
            self.btn_conveyor.setText("Конвейер: ВКЛ")
            self.log("Конвейер включен")
        else:
            self.robot.conveyer_stop()
            self.btn_conveyor.setText("Конвейер: ВЫКЛ")
            self.log("Конвейер выключен")

    def stop_motion(self):
        self.robot.setCartesianVelocity([0.0] * 6)
```

## Шаг 5. Допиши подключение и старт

В `__init__` добавь:

```python
        self.state = "OFF"
        self.apply_state()
```

и подключи новые кнопки:

```python
        self.btn_gripper.toggled.connect(self.on_gripper)
        self.btn_conveyor.toggled.connect(self.on_conveyor)
```

## Шаг 6. Научи игрушку режимам

`robot.py` теперь выглядит так:

```python
class ToyRobot:
    def __init__(self):
        self.xyz = [0.5, -0.13, 0.3]
        self.vc = [0.0] * 6
        self.tool = 0
        self.conveyor = 0
        self.mode = "idle"

    def setCartesianVelocity(self, v):
        if self.mode != "cart":
            return False
        self.vc = list(v)
        return True

    def step(self, dt):
        for i in range(3):
            self.xyz[i] += self.vc[i] * dt

    def connect(self):
        return True

    def engage(self):
        return True

    def disengage(self):
        return True

    def moveToInitialPose(self):
        self.xyz = [0.5, -0.13, 0.3]
        self.mode = "idle"
        return True

    def manualCartMode(self):
        self.mode = "cart"
        return True

    def stop(self):
        self.vc = [0.0] * 6
        self.mode = "idle"
        return True

    def toolON(self):
        self.tool = 1
        return True

    def toolOFF(self):
        self.tool = 0
        return True

    def conveyer_start(self):
        self.conveyor = 1
        return True

    def conveyer_stop(self):
        self.conveyor = 0
        return True

    def getToolPosition(self):
        return self.xyz + [0.0, 0.0, 0.0]

    def getToolState(self):
        return self.tool
```

**Зачем `if self.mode != "cart": return False`.** Настоящий робот поступает именно так:
если ручной режим не включён, команда скорости молча отклоняется. Пусть игрушка ведёт себя
так же — тогда на площадке не будет сюрпризов.

## Проверь себя

- [ ] при запуске доступна только «Вкл»
- [ ] после «Вкл» доступны «Выкл», «Возврат на старт», «Ручной режим», схват, конвейер
- [ ] джойстики серые до «Ручного режима»
- [ ] после «Ручного режима» джойстики работают
- [ ] «Экстренное торможение» блокирует всё, кроме «Выкл»
- [ ] схват и конвейер работают до ручного режима

## Если не работает

| Симптом | Причина |
|---|---|
| всё серое и не нажимается | забыл `self.apply_state()` в `__init__` |
| кнопка нажимается, но ничего не делает | не вызвал `apply_state()` после смены состояния |
| джойстик не двигает | `ToyRobot` вернул `False` — не включён ручной режим |
| двойной журнал при паузе | `toggled` вместо `clicked` у радиокнопок |

## Дома

Сделай так, чтобы кнопка схвата меняла подпись и цвет при нажатии.

---

# Занятие 7. Move J и переключатель режимов

**Что получится:** шесть моторов крутятся в две стороны, а второй режим при этом заблокирован.

**Новые слова:** список виджетов по индексу, `clicked` у радиокнопки.

## Шаг 1. Добавь в форму

Двенадцать кнопок:

| objectName | text |
|---|---|
| `btn_j1p` … `btn_j6p` | J1+ … J6+ |
| `btn_j1m` … `btn_j6m` | J1− … J6− |

И шесть меток: `lbl_j1` … `lbl_j6`, текст `0.0°`.

Совет: сделай одну пару, скопируй пять раз, потом переименуй. Быстрее, чем ставить вручную.

## Шаг 2. Допиши игрушку

В `ToyRobot.__init__`:

```python
        self.q = [0.0] * 6       # углы моторов
        self.vj = [0.0] * 6      # скорость моторов
```

Новые методы:

```python
    def setJointVelocity(self, v):
        if self.mode != "joint":
            return False
        self.vj = list(v)
        return True

    def manualJointMode(self):
        self.mode = "joint"
        return True

    def getMotorPositionRadians(self):
        return list(self.q)
```

И в `step` добавь движение моторов:

```python
    def step(self, dt):
        for i in range(3):
            self.xyz[i] += self.vc[i] * dt
        for i in range(6):
            self.q[i] += self.vj[i] * dt
```

В `stop` добавь `self.vj = [0.0] * 6`.

## Шаг 3. Допиши состояния

В `ALLOWED` добавь строку:

```python
    "MANUAL_JOINT": ["btn_off", "btn_home", "btn_pause", "btn_estop",
                     "btn_gripper", "btn_conveyor", "radio_cart", "radio_joint"],
```

И в `MANUAL_CART` допиши `"radio_cart", "radio_joint"`.

В `STATE_TEXT`:

```python
    "MANUAL_JOINT": "В работе (Move J)",
```

## Шаг 4. Блокировка режимов в apply_state

Допиши в конец `apply_state`, перед `setText`:

```python
        joint = self.state == "MANUAL_JOINT"
        for i in range(6):
            getattr(self, "btn_j{}p".format(i + 1)).setEnabled(joint)
            getattr(self, "btn_j{}m".format(i + 1)).setEnabled(joint)
```

И добавь радиокнопки в список тех, что выключаются в начале метода. Строку
`for name in (...)` замени целиком на такую — иначе радиокнопки останутся активными
после аварийной остановки:

```python
        for name in ("btn_on", "btn_off", "btn_pause", "btn_estop", "btn_home",
                     "btn_manual", "btn_gripper", "btn_conveyor",
                     "radio_cart", "radio_joint"):
            getattr(self, name).setEnabled(False)
```

## Шаг 5. Обработчики

```python
    def jog_joint(self, index, sign):
        speed = [0.0] * 6
        speed[index] = 0.1 * sign
        if not self.robot.setJointVelocity(speed):
            self.log("Команда отклонена: робот не в режиме Move J")
            return
        self.log("Двигается мотор J{}".format(index + 1))

    def on_mode(self):
        if self.state not in ("MANUAL_CART", "MANUAL_JOINT"):
            return
        if self.radio_joint.isChecked():
            self.robot.manualJointMode()
            self.state = "MANUAL_JOINT"
        else:
            self.robot.manualCartMode()
            self.state = "MANUAL_CART"
        self.log("Режим управления: " + ("Move J" if self.radio_joint.isChecked() else "Move L"))
        self.apply_state()
```

## Шаг 6. Подключение

```python
        for i in range(6):
            plus = getattr(self, "btn_j{}p".format(i + 1))
            minus = getattr(self, "btn_j{}m".format(i + 1))
            plus.pressed.connect(lambda k=i: self.jog_joint(k, +1))
            plus.released.connect(self.jog_stop)
            minus.pressed.connect(lambda k=i: self.jog_joint(k, -1))
            minus.released.connect(self.jog_stop)

        self.radio_cart.clicked.connect(self.on_mode)
        self.radio_joint.clicked.connect(self.on_mode)
```

В `jog_stop` добавь:

```python
        self.robot.setJointVelocity([0.0] * 6)
```

## Шаг 7. Покажи углы

В конец `update_tables`:

```python
        rads = self.robot.getMotorPositionRadians()
        for i in range(6):
            getattr(self, "lbl_j{}".format(i + 1)).setText(
                "{:.1f}°".format(math.degrees(rads[i])))
```

Не забудь `import math` в начале файла.

## Шаг 8. Поправь паузу

Режимов стало два, а `on_pause` из занятия 6 проверяет только `MANUAL_CART`. Замени начало:

```python
    def on_pause(self):
        if self.state in ("MANUAL_CART", "MANUAL_JOINT"):
            self.state_before_pause = self.state
            self.stop_motion()
            self.robot.pause()
            self.state = "PAUSED"
            self.btn_pause.setText("Пуск")
            self.log("Пауза")
        elif self.state == "PAUSED":
            self.robot.play()
            self.state = self.state_before_pause
            self.btn_pause.setText("Пауза")
            self.log("Работа возобновлена")
        self.apply_state()
```

И добавь в `__init__`:

```python
        self.state_before_pause = "AT_START"
```

Без этого после паузы в режиме Move J робот вернётся в Move L.

## Что это значит

- `radio_cart` и `radio_joint` — переключатель. `isChecked()` говорит, какая включена.
- `clicked` у радиокнопки срабатывает только от нажатия мышкой, а `toggled` — ещё и от
  программного `setChecked(True)`. Поэтому здесь `clicked`, иначе журнал будет писать дважды.
- `"btn_j{}p".format(i + 1)` при `i=0` даёт `btn_j1p`. Так двенадцать кнопок обслуживаются
  одним циклом.

## Проверь себя

- [ ] Move J крутит все шесть моторов в обе стороны
- [ ] углы в метках меняются
- [ ] при Move J кнопки X/Y/Z серые
- [ ] при Move L кнопки J серые
- [ ] переключение не сбивает состояние

## Если не работает

| Симптом | Причина |
|---|---|
| кнопки J не находятся | имена не `btn_j1p`, а, например, `btn_J1p` |
| журнал пишет режим дважды | использовал `toggled` вместо `clicked` |
| моторы не крутятся | `setJointVelocity` вернул `False` — не включён режим joint |

## Дома

Подпиши на кнопках направление и номер мотора так, чтобы эксперт понял без объяснений.

---

# Занятие 8. Сохранение журнала в файл

**Что получится:** журнал сохраняется в файл с временем в каждой строке и дописывается сам.

**Новые слова:** `QFileDialog`, `try/except`, `os.path`.

## Шаг 1. Создай config.py

```python
LOG_EXT = (".txt", ".log")
CATEGORIES = ["Банан", "Ключ", "Морковка"]
```

## Шаг 2. Держи строки журнала в списке

В `__init__`:

```python
        self.log_lines = []
```

Измени `log`:

```python
    def log(self, message):
        line = "{} {}".format(datetime.now().strftime("%H:%M:%S"), message)
        self.txt_log.appendPlainText(line)
        self.log_lines.append(line)
        self.autosave()
```

## Шаг 3. Проверка пути

```python
    def path_ok(self, path, quiet=False):
        if not path.lower().endswith(config.LOG_EXT):
            if not quiet:
                QMessageBox.warning(self, "Ошибка",
                                    "Файл должен иметь расширение .txt или .log")
            return False
        folder = os.path.dirname(os.path.abspath(path))
        if not os.path.isdir(folder):
            if not quiet:
                QMessageBox.warning(self, "Ошибка", "Папка не существует:\n" + folder)
            return False
        return True
```

Функция отвечает на два вопроса: правильное ли расширение и существует ли папка.
`quiet=True` значит «проверь молча», без окошка — нужно для автосохранения.

## Шаг 4. Автосохранение

```python
    def autosave(self):
        path = self.edt_path.text().strip()
        if not path or not self.path_ok(path, quiet=True):
            return
        try:
            with open(path, "a", encoding="utf-8") as f:
                f.write(self.log_lines[-1] + "\n")
        except OSError:
            pass
```

`"a"` значит «дописать в конец». `try/except` спасает от падения, если файл занят
или на флешке нет места.

## Шаг 5. Кнопки

```python
    def on_browse(self):
        path, _ = QFileDialog.getSaveFileName(self, "Файл лога", "",
                                              "Текст (*.txt);;Лог (*.log)")
        if path:
            self.edt_path.setText(path)

    def on_save(self):
        path = self.edt_path.text().strip()
        if not path:
            QMessageBox.warning(self, "Ошибка", "Укажите путь к файлу")
            return
        if not self.path_ok(path):
            return
        try:
            with open(path, "w", encoding="utf-8") as f:
                f.write("\n".join(self.log_lines) + "\n")
        except OSError as error:
            QMessageBox.critical(self, "Ошибка", "Не удалось сохранить:\n" + str(error))
            return
        self.log("Логи сохранены: " + path)
```

`"w"` значит «перезаписать». Это кнопка «Сохранить состояние системы» — она делает полный файл.

## Шаг 6. Подключение и импорты

```python
import config
from PyQt5.QtWidgets import QFileDialog, QMessageBox
```

```python
        self.btn_browse.clicked.connect(self.on_browse)
        self.btn_save.clicked.connect(self.on_save)
```

## Проверь себя

- [ ] ввели путь `C:/нет/такой/папки/log.txt` — появилось окошко с ошибкой, программа жива
- [ ] ввели `log.xyz` — отказ из-за расширения
- [ ] ввели нормальный путь, нажали «Сохранить» — файл появился
- [ ] открыли файл — в каждой строке время
- [ ] нажали ещё кнопку — файл дополнился сам

## Если не работает

| Симптом | Причина |
|---|---|
| файл не создаётся | папки не существует |
| в файле нет времени | `log` пишет без `strftime` |
| программа падает на сохранении | нет `try/except` вокруг `open` |

## Дома

Сделай так, чтобы при старте программы поле пути уже было заполнено, например
`logs/session.txt`.

# Занятие 9. Статистика перемещённых объектов

**Что получится:** таблица, в которой кнопкой «+» отмечаются перенесённые объекты,
и время каждого нажатия записывается автоматически.

**Новые слова:** `setCellWidget`, замыкание в `lambda`.

## Шаг 1. Добавь в форму таблицу

`Table Widget` с именем `tbl_stats`. Пока просто положи её под журналом.

## Шаг 2. Настрой таблицу

Допиши в конец `setup_tables`:

```python
        s = self.tbl_stats
        s.setRowCount(4)
        s.setColumnCount(4)
        s.setHorizontalHeaderLabels(["Категория", "Кол-во", "Время", "+"])
        s.setEditTriggers(QAbstractItemView.NoEditTriggers)

        self.stats = {}
        for row, name in enumerate(config.CATEGORIES + ["Брак"]):
            self.stats[name] = {"count": 0, "time": ""}
            s.setItem(row, 0, QTableWidgetItem(name))
            s.setItem(row, 1, QTableWidgetItem("0"))
            s.setItem(row, 2, QTableWidgetItem(""))
            btn = QPushButton("+")
            btn.setFixedWidth(40)
            btn.clicked.connect(lambda _checked=False, n=name: self.add_stat(n))
            s.setCellWidget(row, 3, btn)
```

Не забудь `from PyQt5.QtWidgets import QPushButton`.

## Шаг 3. Обработчик

```python
    def add_stat(self, name):
        record = self.stats[name]
        record["count"] += 1
        record["time"] = datetime.now().strftime("%H:%M:%S")
        row = (config.CATEGORIES + ["Брак"]).index(name)
        self.tbl_stats.item(row, 1).setText(str(record["count"]))
        self.tbl_stats.item(row, 2).setText(record["time"])
        self.log("Объект «{}» перемещён, всего: {}".format(name, record["count"]))
```

## Что это значит

- `setCellWidget(row, 3, btn)` кладёт настоящую кнопку внутрь ячейки таблицы. Так и делают
  «кнопку + в каждой строке».
- `lambda _checked=False, n=name: ...` — здесь важна вторая часть. `name` меняется в цикле,
  и без `n=name` все кнопки запомнили бы последнюю категорию («Брак»).
- `self.stats` — словарь, где хранятся настоящие числа. Таблица только показывает их.
  Если хранить данные только в таблице, их неудобно обрабатывать.

## Проверь себя

- [ ] в таблице четыре строки: три категории и «Брак»
- [ ] нажатие «+» увеличивает счётчик
- [ ] время обновляется при каждом нажатии
- [ ] в журнале появляется строка о переносе

## Если не работает

| Симптом | Причина |
|---|---|
| все «+» увеличивают «Брак» | забыл `n=name` в lambda |
| `AttributeError` на `self.stats` | не создал словарь в `setup_tables` |
| время пустое | не вызвал `strftime` |

## Дома

Сделай так, чтобы счётчик нельзя было увеличить выше 4 — в ячейке помещается четыре объекта.

---

# Занятие 10. Сигнальная лампа

**Что получится:** квадрат на форме меняет цвет по состоянию робота. Это 2 балла — самый
выгодный код в модуле.

**Новые слова:** `setStyleSheet`, словарь цветов.

## Шаг 1. Настрой метку в Designer

Выбери `lbl_lamp`. В свойствах:

- `minimumSize` и `maximumSize` — 24 на 24
- `frameShape` — `NoFrame`

## Шаг 2. Цвета

В начало `app.py`:

```python
COLORS = {
    "off":    "#808080",
    "blue":   "#1565c0",
    "green":  "#2e7d32",
    "yellow": "#f9a825",
    "red":    "#c62828",
}
```

## Шаг 3. Метод

```python
    def set_lamp(self, color):
        self.lbl_lamp.setStyleSheet(
            "background-color: {}; border-radius: 12px;".format(COLORS[color]))
        self.robot.setLamp(color)
```

`border-radius: 12px` при размере 24×24 делает из квадрата круг.

## Шаг 4. Привяжи к состояниям

Добавь по одной строке в обработчики:

| Обработчик | Что добавить |
|---|---|
| `__init__` | `self.set_lamp("off")` |
| `on_power_on` | `self.set_lamp("blue")` |
| `on_power_off` | `self.set_lamp("off")` |
| `on_home` | `self.set_lamp("blue")` |
| `on_manual` | `self.set_lamp("green")` |
| `on_mode` | `self.set_lamp("green")` |
| `on_pause` (пауза) | `self.set_lamp("yellow")` |
| `on_pause` (пуск) | `self.set_lamp("green")` |
| `on_estop` | `self.set_lamp("red")` |

## Шаг 5. Кнопка лампы

Добавь в форму кнопку `btn_lamp` с текстом «Лампа». Допиши её в два места:

```python
ALLOWED["AT_START"] = ["btn_off", "btn_home", "btn_manual",
                       "btn_gripper", "btn_conveyor", "btn_lamp"]
```

и в список тех, что выключаются в начале `apply_state` — замени строку `for name in (...)`
целиком:

```python
        for name in ("btn_on", "btn_off", "btn_pause", "btn_estop", "btn_home",
                     "btn_manual", "btn_gripper", "btn_conveyor", "btn_lamp",
                     "radio_cart", "radio_joint"):
            getattr(self, name).setEnabled(False)
```

Обработчик:

```python
    def on_lamp(self):
        self.lamp_enabled = not self.lamp_enabled
        self.set_lamp(LAMP_BY_STATE[self.state] if self.lamp_enabled else "off")
        self.log("Сигнальная лампа: " + ("включена" if self.lamp_enabled else "выключена"))
```

и в `__init__`:

```python
        self.lamp_enabled = True
```

словарь:

```python
LAMP_BY_STATE = {
    "OFF": "off", "AT_START": "blue", "MANUAL_CART": "green",
    "MANUAL_JOINT": "green", "PAUSED": "yellow", "ESTOP": "red",
}
```

## Что это значит

- `setStyleSheet` — это CSS для виджета. `background-color` — цвет фона.
- Цвет привязан к **состоянию**, а не к кнопке. Эксперт специально проверяет, что при
  смене состояния меняется и лампа.
- Настоящая лампа управляется отдельным устройством, но команда та же — цвет.

## Проверь себя

- [ ] выключено — серый
- [ ] после «Вкл» — синий
- [ ] в ручном режиме — зелёный
- [ ] пауза — жёлтый
- [ ] аварийная остановка — красный

## Если не работает

| Симптом | Причина |
|---|---|
| квадрат во весь экран | не задал `maximumSize` 24×24 |
| цвет не меняется | вызвал `set_lamp` не в том обработчике |
| `KeyError` | состояние не совпадает с ключом в `LAMP_BY_STATE` |

## Дома

Проверь, что при нажатии физической кнопки аварийной остановки (её имитирует
«Экстренное торможение») лампа тоже краснеет.

---

# Занятие 11. Подключение настоящего API

**Что получится:** одна строка в `config.py` меняет игрушку на настоящего робота.

**Новые слова:** обёртка, одинаковый интерфейс.

Робота у нас нет, но настоящий API устроен так же. Задача — чтобы приложение не заметило
подмены.

## Шаг 1. Допиши config.py

```python
ROBOT = "toy"          # "toy" — игрушка, "real" — настоящий
ROBOT_IP = "192.168.2.100"
LAMP_IP = "192.168.2.101"
```

## Шаг 2. Создай real_robot.py

```python
from motion.core import LedLamp, RobotControl

LAMP_CODE = {"off": "0000", "blue": "1000", "green": "0100",
             "yellow": "0010", "red": "0001"}


class RealRobot:
    def __init__(self, ip, lamp_ip):
        self.rc = RobotControl(ip)
        self.lamp = LedLamp(lamp_ip)

    def connect(self):
        return self.rc.connect()

    def engage(self):
        return self.rc.engage()

    def disengage(self):
        return self.rc.disengage()

    def moveToInitialPose(self):
        self.rc.moveToInitialPose()
        return True

    def manualCartMode(self):
        return self.rc.manualCartMode()

    def manualJointMode(self):
        return self.rc.manualJointMode()

    def setCartesianVelocity(self, v):
        return self.rc.setCartesianVelocity(v)

    def setJointVelocity(self, v):
        return self.rc.setJointVelocity(v)

    def step(self, dt):
        pass

    def stop(self):
        return self.rc.stop()

    def pause(self):
        return self.rc.pause()

    def play(self):
        return self.rc.play()

    def toolON(self):
        return self.rc.toolON()

    def toolOFF(self):
        return self.rc.toolOFF()

    def conveyer_start(self):
        return self.rc.conveyer_start()

    def conveyer_stop(self):
        return self.rc.conveyer_stop()

    def getMotorPositionRadians(self):
        return self.rc.getMotorPositionRadians()

    def getMotorPositionTick(self):
        return self.rc.getMotorPositionTick()

    def getActualTemperature(self):
        return self.rc.getActualTemperature()

    def getToolPosition(self):
        return self.rc.getToolPosition()

    def getToolState(self):
        return self.rc.getToolState()

    def setLamp(self, color):
        return self.lamp.setLamp(LAMP_CODE.get(color, "0000"))
```

Заметь: `step` тут пустой. Настоящий робот двигается сам, его не надо толкать.

## Шаг 3. Научи robot.py выбирать

В конец `robot.py`:

```python
import config


def make_robot():
    if config.ROBOT == "real":
        from real_robot import RealRobot
        return RealRobot(config.ROBOT_IP, config.LAMP_IP)
    return ToyRobot()
```

## Шаг 4. Замени в app.py

```python
from robot import make_robot
```

```python
        self.robot = make_robot()
```

Всё. Больше в приложении ничего не меняется.

## Пять вещей, которые надо знать про настоящий API

1. `setCartesianVelocity` и `setJointVelocity` работают **только когда уже включён ручной
   режим**, иначе молча возвращают `False`. Поэтому мы и написали кнопку «Ручной режим».
2. Скорость обрезается: 0,2 м/с и 0,2 рад/с. Больше не поедет.
3. Это уставка скорости, а не «шаг»: отпустил кнопку — обязательно послал нули.
4. Сначала `connect()`, потом `engage()`, и только потом движение.
5. `moveToInitialPose()` после завершения оставляет робота в автоматическом режиме —
   ручной надо включать заново.

## Проверь себя

- [ ] с `ROBOT = "toy"` всё работает как раньше
- [ ] с `ROBOT = "real"` программа не падает, если робота нет — пишет в журнал
- [ ] в `app.py` нет ни одного `import motion`

## Если не работает

| Симптом | Причина |
|---|---|
| `ModuleNotFoundError: motion` | не установлен пакет API |
| джойстик молчит на настоящем | не включён ручной режим |
| приложение падает при запуске | `import motion` попал в `app.py` |

## Дома

Проверь, что при обрыве связи интерфейс не зависает намертво: кнопки должны остаться
нажимаемыми.

---

# Занятие 12. Сборка с нуля

**Цель:** проверить, что ты умеешь, а не что видел.

## Часть 1. 90 минут

Пустая папка. На столе — только техническое задание на бумаге. Интернет можно,
LLM нельзя.

Собери всё приложение по памяти. Подглядывать в методичку нельзя — в ней весь ответ.

## Часть 2. 30 минут

Прогони демонстрацию вслух, по пунктам:

1. Открыть окно, растянуть, показать, что ничего не наезжает.
2. «Вкл» → журнал «Робот включен», лампа синяя.
3. Показать таблицы: тики, радианы, градусы, температура, поза, схват.
4. Подождать 3 секунды — цифры меняются.
5. Конвейер вкл и выкл.
6. Схват закрыть и открыть.
7. Показать, что джойстики серые.
8. «Ручной режим» → джойстики ожили, журнал.
9. «Возврат на старт» → лампа синяя, журнал.
10. Move L по всем шести кнопкам, с журналом координаты.
11. Переключить на Move J — Move L заблокировался. Пройти все шесть моторов.
12. «Пауза» → жёлтая лампа. «Пуск» → зелёная.
13. «Экстренное торможение» → красная лампа, конвейер встал, всё заблокировано.
14. «+» в каждой категории, время обновилось.
15. Плохой путь → отказ. Хороший → файл с временем.
16. Показать README и ветку Git.
17. Перенести три объекта в ячейки, которые назовёт эксперт.

## Проверь себя

- [ ] приложение собрано за 90 минут без методички
- [ ] все 17 пунктов проходят без запинки
- [ ] README написан
- [ ] ветка `NN_moduleA` отправлена, коммиты осмысленные

---

# Приложение А. Полный листинг app.py

Сверь со своим. Не копируй — сравни.

```python
import os
import sys
from datetime import datetime
from math import degrees

from PyQt5 import uic
from PyQt5.QtCore import QTimer
from PyQt5.QtWidgets import (QAbstractItemView, QApplication, QFileDialog,
                             QMainWindow, QMessageBox, QPushButton,
                             QTableWidgetItem)

import config
from robot import make_robot

BASE = os.path.dirname(os.path.abspath(__file__))

COLORS = {
    "off":    "#808080",
    "blue":   "#1565c0",
    "green":  "#2e7d32",
    "yellow": "#f9a825",
    "red":    "#c62828",
}

STATE_TEXT = {
    "OFF":          "Выключен",
    "AT_START":     "Ожидает (стартовая позиция)",
    "MANUAL_CART":  "В работе (Move L)",
    "MANUAL_JOINT": "В работе (Move J)",
    "PAUSED":       "Пауза",
    "ESTOP":        "Аварийная остановка",
}

LAMP_BY_STATE = {
    "OFF": "off", "AT_START": "blue", "MANUAL_CART": "green",
    "MANUAL_JOINT": "green", "PAUSED": "yellow", "ESTOP": "red",
}

ALLOWED = {
    "OFF":          ["btn_on"],
    "AT_START":     ["btn_off", "btn_home", "btn_manual", "btn_gripper",
                     "btn_conveyor", "btn_lamp"],
    "MANUAL_CART":  ["btn_off", "btn_home", "btn_pause", "btn_estop",
                     "btn_gripper", "btn_conveyor", "btn_lamp",
                     "radio_cart", "radio_joint"],
    "MANUAL_JOINT": ["btn_off", "btn_home", "btn_pause", "btn_estop",
                     "btn_gripper", "btn_conveyor", "btn_lamp",
                     "radio_cart", "radio_joint"],
    "PAUSED":       ["btn_off", "btn_pause", "btn_estop", "btn_home"],
    "ESTOP":        ["btn_off"],
}

CART_AXES = [("btn_xp", "btn_xm"), ("btn_yp", "btn_ym"), ("btn_zp", "btn_zm")]


class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        uic.loadUi(os.path.join(BASE, "ui", "mainwindow.ui"), self)

        self.robot = make_robot()
        self.state = "OFF"
        self.state_before_pause = "AT_START"
        self.lamp_enabled = True
        self.log_lines = []

        self.setup_tables()
        self.connect_signals()
        self.apply_state()
        self.set_lamp("off")

        self.timer = QTimer(self)
        self.timer.timeout.connect(self.tick)
        self.timer.start(200)

        self.log("Робот не подключен")

    def setup_tables(self):
        t = self.tbl_motors
        t.setRowCount(4)
        t.setColumnCount(6)
        t.setVerticalHeaderLabels(["тики", "радианы", "градусы", "°C"])
        t.setHorizontalHeaderLabels(["J1", "J2", "J3", "J4", "J5", "J6"])
        t.setEditTriggers(QAbstractItemView.NoEditTriggers)

        p = self.tbl_pose
        p.setRowCount(1)
        p.setColumnCount(7)
        p.setVerticalHeaderLabels(["поза"])
        p.setHorizontalHeaderLabels(["X", "Y", "Z", "Rx", "Ry", "Rz", "схват"])
        p.setEditTriggers(QAbstractItemView.NoEditTriggers)

        s = self.tbl_stats
        s.setRowCount(4)
        s.setColumnCount(4)
        s.setHorizontalHeaderLabels(["Категория", "Кол-во", "Время", "+"])
        s.setEditTriggers(QAbstractItemView.NoEditTriggers)

        self.stats = {}
        for row, name in enumerate(config.CATEGORIES + ["Брак"]):
            self.stats[name] = {"count": 0, "time": ""}
            s.setItem(row, 0, QTableWidgetItem(name))
            s.setItem(row, 1, QTableWidgetItem("0"))
            s.setItem(row, 2, QTableWidgetItem(""))
            btn = QPushButton("+")
            btn.setFixedWidth(40)
            btn.clicked.connect(lambda _checked=False, n=name: self.add_stat(n))
            s.setCellWidget(row, 3, btn)

    def connect_signals(self):
        self.btn_on.clicked.connect(self.on_power_on)
        self.btn_off.clicked.connect(self.on_power_off)
        self.btn_pause.clicked.connect(self.on_pause)
        self.btn_estop.clicked.connect(self.on_estop)
        self.btn_home.clicked.connect(self.on_home)
        self.btn_manual.clicked.connect(self.on_manual)

        self.btn_gripper.toggled.connect(self.on_gripper)
        self.btn_conveyor.toggled.connect(self.on_conveyor)
        self.btn_lamp.clicked.connect(self.on_lamp)

        self.radio_cart.clicked.connect(self.on_mode)
        self.radio_joint.clicked.connect(self.on_mode)

        for axis, (plus, minus) in enumerate(CART_AXES):
            getattr(self, plus).pressed.connect(lambda a=axis: self.jog_cart(a, +1))
            getattr(self, plus).released.connect(self.jog_stop)
            getattr(self, minus).pressed.connect(lambda a=axis: self.jog_cart(a, -1))
            getattr(self, minus).released.connect(self.jog_stop)

        for i in range(6):
            plus = getattr(self, "btn_j{}p".format(i + 1))
            minus = getattr(self, "btn_j{}m".format(i + 1))
            plus.pressed.connect(lambda k=i: self.jog_joint(k, +1))
            plus.released.connect(self.jog_stop)
            minus.pressed.connect(lambda k=i: self.jog_joint(k, -1))
            minus.released.connect(self.jog_stop)

        self.btn_browse.clicked.connect(self.on_browse)
        self.btn_save.clicked.connect(self.on_save)

    # ---------------- кнопки ----------------

    def on_power_on(self):
        if not self.robot.connect():
            self.log("Робот не подключен")
            return
        self.robot.engage()
        self.log("Робот включен")
        self.robot.moveToInitialPose()
        self.state = "AT_START"
        self.log("Робот на стартовой позиции")
        self.apply_state()
        self.set_lamp("blue")

    def on_power_off(self):
        self.stop_motion()
        self.robot.conveyer_stop()
        self.btn_conveyor.setChecked(False)
        self.robot.disengage()
        self.state = "OFF"
        self.btn_pause.setText("Пауза")
        self.log("Робот выключен")
        self.apply_state()
        self.set_lamp("off")

    def on_home(self):
        self.stop_motion()
        self.robot.moveToInitialPose()
        self.state = "AT_START"
        self.log("Робот на стартовой позиции")
        self.apply_state()
        self.set_lamp("blue")

    def on_manual(self):
        if self.state != "AT_START":
            return
        if self.radio_joint.isChecked():
            self.robot.manualJointMode()
            self.state = "MANUAL_JOINT"
        else:
            self.robot.manualCartMode()
            self.state = "MANUAL_CART"
        self.log("Робот в режиме ручного управления")
        self.apply_state()
        self.set_lamp("green")

    def on_mode(self):
        if self.state not in ("MANUAL_CART", "MANUAL_JOINT"):
            return
        if self.radio_joint.isChecked():
            self.robot.manualJointMode()
            self.state = "MANUAL_JOINT"
        else:
            self.robot.manualCartMode()
            self.state = "MANUAL_CART"
        self.log("Режим управления: " + ("Move J" if self.radio_joint.isChecked() else "Move L"))
        self.apply_state()

    def on_pause(self):
        if self.state in ("MANUAL_CART", "MANUAL_JOINT"):
            self.state_before_pause = self.state
            self.stop_motion()
            self.robot.pause()
            self.state = "PAUSED"
            self.btn_pause.setText("Пуск")
            self.log("Пауза")
            self.set_lamp("yellow")
        elif self.state == "PAUSED":
            self.robot.play()
            self.state = self.state_before_pause
            self.btn_pause.setText("Пауза")
            self.log("Работа возобновлена")
            self.set_lamp("green")
        self.apply_state()

    def on_estop(self):
        self.stop_motion()
        self.robot.stop()
        self.robot.conveyer_stop()
        self.btn_conveyor.setChecked(False)
        self.state = "ESTOP"
        self.btn_pause.setText("Пауза")
        self.log("Аварийная остановка системы")
        self.apply_state()
        self.set_lamp("red")

    def on_gripper(self, checked):
        if checked:
            self.robot.toolON()
            self.btn_gripper.setText("Схват: закрыт")
            self.log("Схват закрыт")
        else:
            self.robot.toolOFF()
            self.btn_gripper.setText("Схват: открыт")
            self.log("Схват открыт")

    def on_conveyor(self, checked):
        if checked:
            self.robot.conveyer_start()
            self.btn_conveyor.setText("Конвейер: ВКЛ")
            self.log("Конвейер включен")
        else:
            self.robot.conveyer_stop()
            self.btn_conveyor.setText("Конвейер: ВЫКЛ")
            self.log("Конвейер выключен")

    def on_lamp(self):
        self.lamp_enabled = not self.lamp_enabled
        self.set_lamp(LAMP_BY_STATE[self.state] if self.lamp_enabled else "off")
        self.log("Сигнальная лампа: " + ("включена" if self.lamp_enabled else "выключена"))

    # ---------------- движение ----------------

    def jog_cart(self, axis, sign):
        if self.state != "MANUAL_CART":
            return
        speed = [0.0] * 6
        speed[axis] = 0.1 * sign
        if not self.robot.setCartesianVelocity(speed):
            self.log("Команда отклонена: робот не в режиме Move L")
            return
        self.log("Текущая координата рабочего инструмента: " + self.pose_text())

    def jog_joint(self, index, sign):
        if self.state != "MANUAL_JOINT":
            return
        speed = [0.0] * 6
        speed[index] = 0.1 * sign
        if not self.robot.setJointVelocity(speed):
            self.log("Команда отклонена: робот не в режиме Move J")
            return
        self.log("Двигается мотор J{}".format(index + 1))

    def jog_stop(self):
        self.robot.setCartesianVelocity([0.0] * 6)
        self.robot.setJointVelocity([0.0] * 6)
        self.log("Текущая координата рабочего инструмента: " + self.pose_text())

    def stop_motion(self):
        self.robot.setCartesianVelocity([0.0] * 6)
        self.robot.setJointVelocity([0.0] * 6)

    # ---------------- таймер ----------------

    def tick(self):
        if self.state in ("MANUAL_CART", "MANUAL_JOINT"):
            self.robot.step(0.2)
        self.update_tables()

    def update_tables(self):
        ticks = self.robot.getMotorPositionTick() or [0.0] * 6
        rads = self.robot.getMotorPositionRadians() or [0.0] * 6
        temps = self.robot.getActualTemperature() or [0.0] * 6
        rows = [(ticks, 0), (rads, 3), ([degrees(r) for r in rads], 1), (temps, 1)]
        for r, (values, digits) in enumerate(rows):
            for c, value in enumerate(values):
                self.set_cell(self.tbl_motors, r, c, "{:.{}f}".format(value, digits))

        pose = self.robot.getToolPosition() or [0.0] * 6
        values = list(pose[:6]) + [self.robot.getToolState()]
        for c, value in enumerate(values):
            text = "{:.3f}".format(value) if c < 6 else ("закрыт" if value else "открыт")
            self.set_cell(self.tbl_pose, 0, c, text)

        for i in range(6):
            getattr(self, "lbl_j{}".format(i + 1)).setText("{:.1f}°".format(degrees(rads[i])))

    @staticmethod
    def set_cell(table, row, col, text):
        item = table.item(row, col)
        if item is None:
            item = QTableWidgetItem()
            table.setItem(row, col, item)
        item.setText(text)

    def pose_text(self):
        pose = self.robot.getToolPosition() or [0.0] * 6
        return "({:.3f}, {:.3f}, {:.3f})".format(pose[0], pose[1], pose[2])

    # ---------------- состояние ----------------

    def apply_state(self):
        for name in ("btn_on", "btn_off", "btn_pause", "btn_estop", "btn_home",
                     "btn_manual", "btn_gripper", "btn_conveyor", "btn_lamp",
                     "radio_cart", "radio_joint"):
            getattr(self, name).setEnabled(False)
        for name in ALLOWED[self.state]:
            getattr(self, name).setEnabled(True)

        cart = self.state == "MANUAL_CART"
        joint = self.state == "MANUAL_JOINT"
        for plus, minus in CART_AXES:
            getattr(self, plus).setEnabled(cart)
            getattr(self, minus).setEnabled(cart)
        for i in range(6):
            getattr(self, "btn_j{}p".format(i + 1)).setEnabled(joint)
            getattr(self, "btn_j{}m".format(i + 1)).setEnabled(joint)

        self.lbl_state.setText(STATE_TEXT[self.state])

    def set_lamp(self, color):
        self.lbl_lamp.setStyleSheet(
            "background-color: {}; border-radius: 12px;".format(COLORS[color]))
        self.robot.setLamp(color)

    # ---------------- журнал ----------------

    def log(self, message):
        line = "{} {}".format(datetime.now().strftime("%H:%M:%S"), message)
        self.txt_log.appendPlainText(line)
        self.log_lines.append(line)
        self.autosave()

    def autosave(self):
        path = self.edt_path.text().strip()
        if not path or not self.path_ok(path, quiet=True):
            return
        try:
            with open(path, "a", encoding="utf-8") as f:
                f.write(self.log_lines[-1] + "\n")
        except OSError:
            pass

    def path_ok(self, path, quiet=False):
        if not path.lower().endswith(config.LOG_EXT):
            if not quiet:
                QMessageBox.warning(self, "Ошибка",
                                    "Файл должен иметь расширение .txt или .log")
            return False
        folder = os.path.dirname(os.path.abspath(path))
        if not os.path.isdir(folder):
            if not quiet:
                QMessageBox.warning(self, "Ошибка", "Папка не существует:\n" + folder)
            return False
        return True

    def on_browse(self):
        path, _ = QFileDialog.getSaveFileName(self, "Файл лога", "",
                                              "Текст (*.txt);;Лог (*.log)")
        if path:
            self.edt_path.setText(path)

    def on_save(self):
        path = self.edt_path.text().strip()
        if not path:
            QMessageBox.warning(self, "Ошибка", "Укажите путь к файлу")
            return
        if not self.path_ok(path):
            return
        try:
            with open(path, "w", encoding="utf-8") as f:
                f.write("\n".join(self.log_lines) + "\n")
        except OSError as error:
            QMessageBox.critical(self, "Ошибка", "Не удалось сохранить:\n" + str(error))
            return
        self.log("Логи сохранены: " + path)

    # ---------------- статистика ----------------

    def add_stat(self, name):
        record = self.stats[name]
        record["count"] += 1
        record["time"] = datetime.now().strftime("%H:%M:%S")
        row = (config.CATEGORIES + ["Брак"]).index(name)
        self.tbl_stats.item(row, 1).setText(str(record["count"]))
        self.tbl_stats.item(row, 2).setText(record["time"])
        self.log("Объект «{}» перемещён, всего: {}".format(name, record["count"]))

    # ---------------- закрытие ----------------

    def closeEvent(self, event):
        self.stop_motion()
        self.robot.conveyer_stop()
        self.robot.disengage()
        super().closeEvent(event)


def main():
    app = QApplication(sys.argv)
    window = MainWindow()
    window.show()
    sys.exit(app.exec_())


if __name__ == "__main__":
    main()
```

# Приложение Б. Полный листинг robot.py

```python
import math

import config


class ToyRobot:
    def __init__(self):
        self.xyz = [0.5, -0.13, 0.3]
        self.q = [0.0] * 6
        self.vc = [0.0] * 6
        self.vj = [0.0] * 6
        self.tool = 0
        self.conveyor = 0
        self.mode = "idle"
        self.temp = [34.0] * 6
        self.lamp = "off"

    def setCartesianVelocity(self, v):
        if self.mode != "cart":
            return False
        self.vc = list(v)
        return True

    def setJointVelocity(self, v):
        if self.mode != "joint":
            return False
        self.vj = list(v)
        return True

    def step(self, dt):
        for i in range(3):
            self.xyz[i] += self.vc[i] * dt
        for i in range(6):
            self.q[i] += self.vj[i] * dt
            goal = 34.0 + abs(self.vj[i]) * 60
            self.temp[i] += (goal - self.temp[i]) * 0.05

    def connect(self):
        return True

    def engage(self):
        return True

    def disengage(self):
        return True

    def moveToInitialPose(self):
        self.xyz = [0.5, -0.13, 0.3]
        self.q = [0.0, 0.0, math.radians(90), 0.0, math.radians(90), 0.0]
        self.mode = "idle"
        return True

    def manualCartMode(self):
        self.mode = "cart"
        return True

    def manualJointMode(self):
        self.mode = "joint"
        return True

    def pause(self):
        self.vc = [0.0] * 6
        self.vj = [0.0] * 6
        return True

    def play(self):
        return True

    def stop(self):
        self.vc = [0.0] * 6
        self.vj = [0.0] * 6
        self.mode = "idle"
        return True

    def toolON(self):
        self.tool = 1
        return True

    def toolOFF(self):
        self.tool = 0
        return True

    def conveyer_start(self):
        self.conveyor = 1
        return True

    def conveyer_stop(self):
        self.conveyor = 0
        return True

    def setLamp(self, color):
        self.lamp = color
        return True

    def getMotorPositionRadians(self):
        return list(self.q)

    def getMotorPositionTick(self):
        return [q / (2 * math.pi) * 4096 for q in self.q]

    def getActualTemperature(self):
        return list(self.temp)

    def getToolPosition(self):
        return self.xyz + [0.0, 0.0, 0.0]

    def getToolState(self):
        return self.tool


def make_robot():
    if config.ROBOT == "real":
        from real_robot import RealRobot
        return RealRobot(config.ROBOT_IP, config.LAMP_IP)
    return ToyRobot()
```

# Приложение В. check_ui.py

Запусти, если приложение падает с `AttributeError` и непонятно, какого виджета не хватает.

```python
import os
import sys

from PyQt5 import uic
from PyQt5.QtWidgets import QApplication, QMainWindow

BASE = os.path.dirname(os.path.abspath(__file__))

NEEDED = ["btn_on", "btn_off", "btn_pause", "btn_estop", "btn_home", "btn_manual",
          "btn_gripper", "btn_conveyor", "btn_lamp", "btn_browse", "btn_save",
          "btn_xp", "btn_xm", "btn_yp", "btn_ym", "btn_zp", "btn_zm",
          "radio_cart", "radio_joint", "tbl_motors", "tbl_pose", "tbl_stats",
          "lbl_state", "lbl_lamp", "txt_log", "edt_path"]
NEEDED += ["btn_j{}p".format(i) for i in range(1, 7)]
NEEDED += ["btn_j{}m".format(i) for i in range(1, 7)]
NEEDED += ["lbl_j{}".format(i) for i in range(1, 7)]

app = QApplication(sys.argv)
window = QMainWindow()
uic.loadUi(os.path.join(BASE, "ui", "mainwindow.ui"), window)

missing = [name for name in NEEDED if not hasattr(window, name)]
if missing:
    print("НЕ ХВАТАЕТ В ФОРМЕ:")
    for name in missing:
        print("   " + name)
else:
    print("Все виджеты на месте")
```

# Приложение Г. Чек-лист перед сдачей

Проверяй по нему, а не по ощущениям. Каждый пункт — баллы.

**Форма и элементы**
- [ ] окно открывается, элементы не перекрываются, при растяжении не разъезжаются
- [ ] все элементы подписаны

**Кнопки**
- [ ] «Вкл» — включает, лампа синяя, журнал
- [ ] «Выкл» — возвращает в исходное, конвейер стоит
- [ ] «Пауза» — подпись меняется на «Пуск»
- [ ] «Экстренное торможение» — мгновенно останавливает, обнуляет программу, блокирует конвейер
- [ ] «Возврат на старт» — робот в начальном положении
- [ ] «Ручной режим» — только после него работают джойстики

**Джойстики**
- [ ] Move L: X, Y, Z в обе стороны
- [ ] Move J: шесть моторов в обе стороны
- [ ] при Move L кнопки J заблокированы и наоборот
- [ ] отпускание кнопки останавливает движение

**Данные**
- [ ] тики, радианы, градусы, температура — по шести моторам
- [ ] поза РИ и состояние схвата
- [ ] обновляется в реальном времени, окно не виснет

**Лампа**
- [ ] синий — ожидание
- [ ] зелёный — работа
- [ ] жёлтый — пауза
- [ ] красный — авария
- [ ] совпадает с индикацией на форме

**Журнал**
- [ ] «Робот включен» / «Робот не подключен»
- [ ] «Робот на стартовой позиции»
- [ ] «Робот в режиме ручного управления»
- [ ] «Текущая координата рабочего инструмента: (…)» при начале и конце перемещения
- [ ] «Аварийная остановка системы»
- [ ] «Пауза»
- [ ] время в каждой строке
- [ ] сохранение в файл по указанному пути
- [ ] проверка пути: плохое расширение и несуществующая папка отклоняются
- [ ] файл обновляется сам при новых событиях

**Статистика**
- [ ] четыре строки: три категории и «Брак»
- [ ] кнопка «+» в каждой строке
- [ ] время последнего переноса обновляется

**Отчётность**
- [ ] README с установкой, запуском, описанием функций и техникой безопасности
- [ ] ветка `NN_moduleA` с осмысленными коммитами
- [ ] репозиторий отправлен

# Приложение Д. Шпаргалка

| Что нужно | Как пишется |
|---|---|
| Создать окно | `class MainWindow(QMainWindow)` |
| Загрузить форму | `uic.loadUi(путь, self)` |
| Кнопка нажата | `btn.clicked.connect(функция)` |
| Кнопку держат | `btn.pressed.connect(...)`, `btn.released.connect(...)` |
| Включить/выключить | `widget.setEnabled(True/False)` |
| Поменять текст | `widget.setText("...")` |
| Текст поля | `edit.text()` |
| Записать в журнал | `txt.appendPlainText("...")` |
| Таймер | `QTimer(self)`, `.start(200)`, `.timeout.connect(...)` |
| Ячейка таблицы | `table.setItem(r, c, QTableWidgetItem("..."))` |
| Прочитать ячейку | `table.item(r, c).text()` |
| Запретить правку | `table.setEditTriggers(QAbstractItemView.NoEditTriggers)` |
| Кнопка в ячейке | `table.setCellWidget(r, c, btn)` |
| Цвет фона | `widget.setStyleSheet("background-color: #2e7d32;")` |
| Время | `datetime.now().strftime("%H:%M:%S")` |
| Записать файл | `open(путь, "w", encoding="utf-8")` |
| Дописать файл | `open(путь, "a", encoding="utf-8")` |
| Выбор файла | `QFileDialog.getSaveFileName(...)` |
| Окошко с ошибкой | `QMessageBox.warning(self, "Ошибка", "текст")` |
| Радиокнопка выбрана | `radio.isChecked()` |


