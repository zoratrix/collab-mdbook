# Управление роботом 2

В ***Управлении робтотм 1*** мы добавили управление по координатам. Кроме этого нужно еще сделать управление по осям J1-J6, выводить текущие углы поворота моторов и запретить одновременное управление по осям и по координатам

## 1) Добавляем кнопки прямого управления моторами и подписи

В Designer добавьте двенадцать кнопок `Push Button`:

![](data:image/png;base64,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)

| `objectName`          | `text`    |
| --------------------- | --------- |
| `btn_j1p` … `btn_j6p` | J1+ … J6+ |
| `btn_j1m` … `btn_j6m` | J1− … J6− |

И шесть меток `QLabel`:

| `objectName`        | `text` |
| ------------------- | ------ |
| `lbl_j1` … `lbl_j6` | 0.0°   |

Удобно сделать одну пару кнопок и одну метку, скопировать пять раз и переименовать. Разместите по строкам:

```
[J1−] [J1+] 0.0°
[J2−] [J2+] 0.0°
...
[J6−] [J6+] 0.0°
```

Выделите добавленные элементы и нажмите **Lay out in a Grid**. Сохраните `.ui`.

Радиокнопки `radio_cart` и `radio_joint` уже есть в форме. `radio_cart` по умолчанию включена.

## 2) Добавляем состояние Move J

В `STATES` нужно добавить новое состояние `MANUAL_JOINT`, а в `BUTTONS` — радиокнопки и кнопки моторов.

Нужно добавить соответствующие кнопки в нужные места в блок констант, либо просто замените блок на новый:

```python
STATES = {
    "OFF": ("Выключен", ["btn_on"]),
    "AT_START": ("Ожидает (стартовая позиция)",
                 ["btn_off", "btn_home", "btn_manual", "btn_gripper", "btn_conveyor"]),
    "MANUAL_CART": ("В работе (Move L)", [
        "btn_off", "btn_home", "btn_pause", "btn_estop",
        "btn_gripper", "btn_conveyor",
        "radio_cart", "radio_joint",  # +добавилось: выбор режима Move L / Move J
        "btn_xp", "btn_xm", "btn_yp", "btn_ym", "btn_zp", "btn_zm",
    ]),
    "MANUAL_JOINT": ("В работе (Move J)", [  # + урок 7: всё состояние новое
        "btn_off", "btn_home", "btn_pause", "btn_estop",
        "btn_gripper", "btn_conveyor",
        "radio_cart", "radio_joint",  # +добавилось: переключатель режимов
        "btn_j1p", "btn_j1m", "btn_j2p", "btn_j2m",  # +добавилось: кнопки Move J
        "btn_j3p", "btn_j3m", "btn_j4p", "btn_j4m",
        "btn_j5p", "btn_j5m", "btn_j6p", "btn_j6m",
    ]),
    "PAUSED": ("Пауза", ["btn_off", "btn_pause", "btn_estop", "btn_home"]),
    "ESTOP": ("Аварийная остановка", ["btn_off"]),
}

BUTTONS = (
    "btn_on", "btn_off", "btn_pause", "btn_estop", "btn_home", "btn_manual",
    "btn_gripper", "btn_conveyor",
    "radio_cart", "radio_joint",  # +добавилось: радиокнопки режимов
    "btn_xp", "btn_xm", "btn_yp", "btn_ym", "btn_zp", "btn_zm",
    "btn_j1p", "btn_j1m", "btn_j2p", "btn_j2m",  # +добавилось: кнопки Move J
    "btn_j3p", "btn_j3m", "btn_j4p", "btn_j4m",
    "btn_j5p", "btn_j5m", "btn_j6p", "btn_j6m",
)

```

Теперь `apply_state` сам включает кнопки Move L только в `MANUAL_CART`, а кнопки Move J — только в `MANUAL_JOINT`. Никаких отдельных циклов для моторов не нужно.

## 3) Методы для управления по осям

В методах `stop_motion` и `jog_stop` добавляется остановка кроме декартового теперь и для осевого управления:

```python
    def stop_motion(self):
        self.robot.setCartesianVelocity([0.0] * 6) # было
        self.robot.setJointVelocity([0.0] * 6) # добавили: передача нулей по осям J1-J6

    def jog_stop(self):
        self.robot.setCartesianVelocity([0.0] * 6) # было
        self.robot.setJointVelocity([0.0] * 6) # добавили
```

**Джойстик моторов**

Добавляем метод для движения осей J1-J6 по джойстику. Метод очень похож на тот что был для декартового джойстика:

```python
    def jog_joint(self, index, sign):
        speed = [0.0] * 6 # массив из шести нулей - передаем значения скорости для всех осей
        speed[index] = 0.05 * sign # для выбранной для управления оси скорость =0.05
        if not self.robot.setJointVelocity(speed): #
            self.log("Команда отклонена: робот не в режиме Move J") # если робот не в режиме joint, setJointVelocity вернёт False, и мы напишем об этом в журнал
            return 
        self.log(f"Двигается мотор J{index + 1}") # запись в лог
```

**Переключение режима управления (координаты\оси)**

У нас есть радиокнопки для выбора режима управления. Переключение этих кнопок будет вызывать метод "выбор режима":

```python
    def on_mode(self):
        if self.state not in ("MANUAL_CART", "MANUAL_JOINT"): # если никакой режим не выбран, то ничего не происходит
            return
        if self.radio_joint.isChecked(): # если выбран переключатель "по осям", то 
            self.robot.manualJointMode() # переходим в режим управления по осям (метод робота)
            self.log("Режим управления: Move J") # в лог пишем запись
            self.set_state("MANUAL_JOINT") #  в нашей программе статус MANUAL_JOINT
        else:
            self.robot.manualCartMode() # если не выбран "по осям", значит выбран "по координатам"
            self.log("Режим управления: Move L") # в лог пишем запись
            self.set_state("MANUAL_CART") #  в нашей программе статус MANUAL_CART
```

**Вход в ручной режим**

В уже существующем методе для ручного режима`on_manual` добавьте установку `radio_cart`:

```
    def on_manual(self):
        self.robot.manualCartMode()
        self.radio_cart.setChecked(True)
        self.log("Робот в режиме ручного управления")
        self.set_state("MANUAL_CART")
```

Так после входа в ручной режим интерфейс всегда показывает Move L. Переключиться на Move J можно будет радиокнопкой.\
**Пауза с запоминанием режима**

Замените код метода `on_pause`:

```python
    def on_pause(self):
        if self.state in ("MANUAL_CART", "MANUAL_JOINT"): # добавляем MANUAL_JOINT
            self.state_before_pause = self.state # запоминаем какое было состояние до паузы
            self.stop_motion() # было
            self.log("Пауза") # было
            self.set_state("PAUSED") # было
        elif self.state == "PAUSED": # было
            self.log("Работа возобновлена") # было
            self.set_state(self.state_before_pause) # возвращаемся в состояние до паузы

```

`state_before_pause` запоминает, в каком ручном режиме мы были. Без этого после паузы в Move J робот вернулся бы в Move L.\\

**Запись углов моторов в таблицу**

В начале файла добавьте модуль math (нужен для перевода из радиан в градусы):

```python
import math
```

И замените `update_tables`:

```python
def update_tables(self):
        p = self.robot.getToolPosition() # было
        for c in range(6): # было
            self.set_cell(self.tbl_pose, 0, c, f"{p[c]:.3f}") # было
        self.set_cell(self.tbl_pose, 0, 6, 
                      "закрыт" if self.robot.getToolState() else "открыт") # было

        rads = self.robot.getMotorPositionRadians() # добавили - заполняем таблицу моторов (строки ниже)
        ticks = self.robot.getMotorPositionTick()
        rads = self.robot.getMotorPositionRadians()
        temps = self.robot.getActualTemperature()
        for c in range(6):
            self.set_cell(self.tbl_motors, 0, c, f"{ticks[c]:.0f}")
            self.set_cell(self.tbl_motors, 1, c, f"{rads[c]:.3f}")
            self.set_cell(self.tbl_motors, 2, c,
                          f"{math.degrees(rads[c]):.1f}")
            self.set_cell(self.tbl_motors, 3, c, f"{temps[c]:.1f}")

        # следующие строки меняют подписи под джойстиками
        self.lbl_j1.setText(f"{math.degrees(rads[0]):.1f}°") # значение положения J1 в подпись под джойстиком
        self.lbl_j2.setText(f"{math.degrees(rads[1]):.1f}°") # аналогично
        self.lbl_j3.setText(f"{math.degrees(rads[2]):.1f}°")
        self.lbl_j4.setText(f"{math.degrees(rads[3]):.1f}°")
        self.lbl_j5.setText(f"{math.degrees(rads[4]):.1f}°")
        self.lbl_j6.setText(f"{math.degrees(rads[5]):.1f}°")
```

Таблица `tbl_motors` снова заполняется: строка 0 — тики (`getMotorPositionTick()`), строка 1 — радианы (`getMotorPositionRadians()`), строка 2 — градусы, строка 3 — температура (`getActualTemperature()`).

`getMotorPositionRadians()` возвращает углы в радианах, поэтому переводим их в градусы через `math.degrees()`. Кроме таблицы, углы выводятся в метки `lbl_j1`…`lbl_j6`.

## 4) Подключение методов

Теперь, когда методы `jog_joint` и `on_mode` уже описаны, подключим кнопки.\
В `__init__` добавьте строку:

```python
        self.state_before_pause = "AT_START"
```

И новые подключения — после подключений Move L:

```
        self.btn_j1p.pressed.connect(lambda: self.jog_joint(0, 1))
        self.btn_j1p.released.connect(self.jog_stop)
        self.btn_j1m.pressed.connect(lambda: self.jog_joint(0, -1))
        self.btn_j1m.released.connect(self.jog_stop)
        self.btn_j2p.pressed.connect(lambda: self.jog_joint(1, 1))
        self.btn_j2p.released.connect(self.jog_stop)
        self.btn_j2m.pressed.connect(lambda: self.jog_joint(1, -1))
        self.btn_j2m.released.connect(self.jog_stop)
        self.btn_j3p.pressed.connect(lambda: self.jog_joint(2, 1))
        self.btn_j3p.released.connect(self.jog_stop)
        self.btn_j3m.pressed.connect(lambda: self.jog_joint(2, -1))
        self.btn_j3m.released.connect(self.jog_stop)
        self.btn_j4p.pressed.connect(lambda: self.jog_joint(3, 1))
        self.btn_j4p.released.connect(self.jog_stop)
        self.btn_j4m.pressed.connect(lambda: self.jog_joint(3, -1))
        self.btn_j4m.released.connect(self.jog_stop)
        self.btn_j5p.pressed.connect(lambda: self.jog_joint(4, 1))
        self.btn_j5p.released.connect(self.jog_stop)
        self.btn_j5m.pressed.connect(lambda: self.jog_joint(4, -1))
        self.btn_j5m.released.connect(self.jog_stop)
        self.btn_j6p.pressed.connect(lambda: self.jog_joint(5, 1))
        self.btn_j6p.released.connect(self.jog_stop)
        self.btn_j6m.pressed.connect(lambda: self.jog_joint(5, -1))
        self.btn_j6m.released.connect(self.jog_stop)

        self.radio_cart.clicked.connect(self.on_mode)
        self.radio_joint.clicked.connect(self.on_mode)
```

## 5) Полный код и проверка

### Проверка

Запустите программу.

1. Нажмите «Вкл», затем «Ручной режим».
2. Убедитесь, что кнопки J1–J6 серые, а X/Y/Z активны.
3. Выберите «По осям». Кнопки X/Y/Z должны стать серыми, а J1–J6 — активными.
4. Нажмите и держите `J1+` — угол `lbl_j1` должен расти.
5. Отпустите — рост остановится.
6. Нажмите `J1−` — угол должен уменьшаться.
7. Нажмите «Пауза» — джойстики станут серыми, подпись кнопки — «Пуск».
8. Нажмите «Пуск» — должен вернуться именно Move J, а не Move L.
9. Выберите «По координатам» — снова должны работать X/Y/Z, а J1–J6 стать серыми.
10. Нажмите «Аварийная остановка» — активна только «Выкл».

### Полный код

```python
import math
import os
import sys
from datetime import datetime

from PyQt5 import uic
from PyQt5.QtCore import QTimer
from PyQt5.QtWidgets import QAbstractItemView, QApplication, QMainWindow, QTableWidgetItem

from robot import ToyRobot

BASE = os.path.dirname(os.path.abspath(__file__))

STATES = {
    "OFF": ("Выключен", ["btn_on"]),
    "AT_START": ("Ожидает (стартовая позиция)",
                 ["btn_off", "btn_home", "btn_manual", "btn_gripper", "btn_conveyor"]),
    "MANUAL_CART": ("В работе (Move L)", [
        "btn_off", "btn_home", "btn_pause", "btn_estop",
        "btn_gripper", "btn_conveyor", "radio_cart", "radio_joint",
        "btn_xp", "btn_xm", "btn_yp", "btn_ym", "btn_zp", "btn_zm",
    ]),
    "MANUAL_JOINT": ("В работе (Move J)", [
        "btn_off", "btn_home", "btn_pause", "btn_estop",
        "btn_gripper", "btn_conveyor", "radio_cart", "radio_joint",
        "btn_j1p", "btn_j1m", "btn_j2p", "btn_j2m",
        "btn_j3p", "btn_j3m", "btn_j4p", "btn_j4m",
        "btn_j5p", "btn_j5m", "btn_j6p", "btn_j6m",
    ]),
    "PAUSED": ("Пауза", ["btn_off", "btn_pause", "btn_estop", "btn_home"]),
    "ESTOP": ("Аварийная остановка", ["btn_off"]),
}

BUTTONS = (
    "btn_on", "btn_off", "btn_pause", "btn_estop", "btn_home", "btn_manual",
    "btn_gripper", "btn_conveyor",
    "radio_cart", "radio_joint",
    "btn_xp", "btn_xm", "btn_yp", "btn_ym", "btn_zp", "btn_zm",
    "btn_j1p", "btn_j1m", "btn_j2p", "btn_j2m",
    "btn_j3p", "btn_j3m", "btn_j4p", "btn_j4m",
    "btn_j5p", "btn_j5m", "btn_j6p", "btn_j6m",
)


class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        uic.loadUi(os.path.join(BASE, "ui", "mainwindow.ui"), self)
        self.txt_log.clear()

        self.btn_on.clicked.connect(self.on_power_on)
        self.btn_off.clicked.connect(self.on_power_off)
        self.btn_pause.clicked.connect(self.on_pause)
        self.btn_estop.clicked.connect(self.on_estop)
        self.btn_home.clicked.connect(self.on_home)
        self.btn_manual.clicked.connect(self.on_manual)

        self.robot = ToyRobot()
        self.setup_tables()

        self.state_before_pause = "AT_START"

        self.btn_gripper.toggled.connect(self.on_gripper)
        self.btn_conveyor.toggled.connect(self.on_conveyor)
        self.set_state("OFF")

        self.btn_xp.pressed.connect(lambda: self.jog_cart(0, 1))
        self.btn_xp.released.connect(self.jog_stop)
        self.btn_xm.pressed.connect(lambda: self.jog_cart(0, -1))
        self.btn_xm.released.connect(self.jog_stop)
        self.btn_yp.pressed.connect(lambda: self.jog_cart(1, 1))
        self.btn_yp.released.connect(self.jog_stop)
        self.btn_ym.pressed.connect(lambda: self.jog_cart(1, -1))
        self.btn_ym.released.connect(self.jog_stop)
        self.btn_zp.pressed.connect(lambda: self.jog_cart(2, 1))
        self.btn_zp.released.connect(self.jog_stop)
        self.btn_zm.pressed.connect(lambda: self.jog_cart(2, -1))
        self.btn_zm.released.connect(self.jog_stop)

        self.btn_j1p.pressed.connect(lambda: self.jog_joint(0, 1))
        self.btn_j1p.released.connect(self.jog_stop)
        self.btn_j1m.pressed.connect(lambda: self.jog_joint(0, -1))
        self.btn_j1m.released.connect(self.jog_stop)
        self.btn_j2p.pressed.connect(lambda: self.jog_joint(1, 1))
        self.btn_j2p.released.connect(self.jog_stop)
        self.btn_j2m.pressed.connect(lambda: self.jog_joint(1, -1))
        self.btn_j2m.released.connect(self.jog_stop)
        self.btn_j3p.pressed.connect(lambda: self.jog_joint(2, 1))
        self.btn_j3p.released.connect(self.jog_stop)
        self.btn_j3m.pressed.connect(lambda: self.jog_joint(2, -1))
        self.btn_j3m.released.connect(self.jog_stop)
        self.btn_j4p.pressed.connect(lambda: self.jog_joint(3, 1))
        self.btn_j4p.released.connect(self.jog_stop)
        self.btn_j4m.pressed.connect(lambda: self.jog_joint(3, -1))
        self.btn_j4m.released.connect(self.jog_stop)
        self.btn_j5p.pressed.connect(lambda: self.jog_joint(4, 1))
        self.btn_j5p.released.connect(self.jog_stop)
        self.btn_j5m.pressed.connect(lambda: self.jog_joint(4, -1))
        self.btn_j5m.released.connect(self.jog_stop)
        self.btn_j6p.pressed.connect(lambda: self.jog_joint(5, 1))
        self.btn_j6p.released.connect(self.jog_stop)
        self.btn_j6m.pressed.connect(lambda: self.jog_joint(5, -1))
        self.btn_j6m.released.connect(self.jog_stop)

        self.radio_cart.clicked.connect(self.on_mode)
        self.radio_joint.clicked.connect(self.on_mode)

        self.timer = QTimer(self)
        self.timer.timeout.connect(self.tick)
        self.timer.start(200)

    def log(self, message):
        time_text = datetime.now().strftime("%H:%M:%S")
        self.txt_log.appendPlainText(f"{time_text} {message}")

    def set_state(self, state):
        self.state = state
        self.apply_state()

    def apply_state(self):
        text, names = STATES[self.state]
        for name in BUTTONS:
            getattr(self, name).setEnabled(name in names)
        self.btn_pause.setText("Пуск" if self.state == "PAUSED" else "Пауза")
        self.lbl_state.setText(text)

    def on_power_on(self):
        self.robot.connect()
        self.robot.engage()
        self.robot.moveToInitialPose()
        self.log("Робот включен")
        self.set_state("AT_START")

    def on_power_off(self):
        self.stop_motion()
        if self.btn_conveyor.isChecked():
            self.btn_conveyor.setChecked(False)
        self.log("Робот выключен")
        self.set_state("OFF")

    def on_home(self):
        self.stop_motion()
        self.robot.moveToInitialPose()
        self.log("Робот на стартовой позиции")
        self.set_state("AT_START")

    def on_manual(self):
        self.robot.manualCartMode()
        self.radio_cart.setChecked(True)
        self.log("Робот в режиме ручного управления")
        self.set_state("MANUAL_CART")

    def on_pause(self):
        if self.state in ("MANUAL_CART", "MANUAL_JOINT"):
            self.state_before_pause = self.state
            self.stop_motion()
            self.log("Пауза")
            self.set_state("PAUSED")
        elif self.state == "PAUSED":
            self.log("Работа возобновлена")
            self.set_state(self.state_before_pause)

    def on_estop(self):
        self.stop_motion()
        self.robot.stop()
        if self.btn_conveyor.isChecked():
            self.btn_conveyor.setChecked(False)
        self.log("Аварийная остановка системы")
        self.set_state("ESTOP")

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
            self.log("Конвейер включён")
        else:
            self.robot.conveyer_stop()
            self.btn_conveyor.setText("Конвейер: ВЫКЛ")
            self.log("Конвейер выключен")

    def stop_motion(self):
        self.robot.setCartesianVelocity([0.0] * 6)
        self.robot.setJointVelocity([0.0] * 6)

    def setup_tables(self):
        self.tbl_motors.setEditTriggers(QAbstractItemView.NoEditTriggers)
        self.tbl_pose.setEditTriggers(QAbstractItemView.NoEditTriggers)

    def tick(self):
        self.robot.step(0.2)
        self.update_tables()

    def update_tables(self):
        p = self.robot.getToolPosition()
        for c in range(6):
            self.set_cell(self.tbl_pose, 0, c, f"{p[c]:.3f}")
        self.set_cell(self.tbl_pose, 0, 6,
                      "закрыт" if self.robot.getToolState() else "открыт")

        ticks = self.robot.getMotorPositionTick()
        rads = self.robot.getMotorPositionRadians()
        temps = self.robot.getActualTemperature()
        for c in range(6):
            self.set_cell(self.tbl_motors, 0, c, f"{ticks[c]:.0f}")
            self.set_cell(self.tbl_motors, 1, c, f"{rads[c]:.3f}")
            self.set_cell(self.tbl_motors, 2, c,
                          f"{math.degrees(rads[c]):.1f}")
            self.set_cell(self.tbl_motors, 3, c, f"{temps[c]:.1f}")

        self.lbl_j1.setText(f"{math.degrees(rads[0]):.1f}°")
        self.lbl_j2.setText(f"{math.degrees(rads[1]):.1f}°")
        self.lbl_j3.setText(f"{math.degrees(rads[2]):.1f}°")
        self.lbl_j4.setText(f"{math.degrees(rads[3]):.1f}°")
        self.lbl_j5.setText(f"{math.degrees(rads[4]):.1f}°")
        self.lbl_j6.setText(f"{math.degrees(rads[5]):.1f}°")

    def set_cell(self, table, row, col, text):
        table.setItem(row, col, QTableWidgetItem(text))

    def jog_cart(self, axis, sign):
        speed = [0.0] * 6
        speed[axis] = 0.05 * sign
        self.robot.setCartesianVelocity(speed)
        self.log("Координата: " + self.pose_text())

    def jog_joint(self, index, sign):
        speed = [0.0] * 6
        speed[index] = 0.05 * sign
        if not self.robot.setJointVelocity(speed):
            self.log("Команда отклонена: робот не в режиме Move J")
            return
        self.log(f"Двигается мотор J{index + 1}")

    def jog_stop(self):
        self.robot.setCartesianVelocity([0.0] * 6)
        self.robot.setJointVelocity([0.0] * 6)

    def on_mode(self):
        if self.state not in ("MANUAL_CART", "MANUAL_JOINT"):
            return
        if self.radio_joint.isChecked():
            self.robot.manualJointMode()
            self.log("Режим управления: Move J")
            self.set_state("MANUAL_JOINT")
        else:
            self.robot.manualCartMode()
            self.log("Режим управления: Move L")
            self.set_state("MANUAL_CART")

    def pose_text(self):
        p = self.robot.getToolPosition()
        return f"({p[0]:.3f}, {p[1]:.3f}, {p[2]:.3f})"


app = QApplication(sys.argv)
window = MainWindow()
window.show()
sys.exit(app.exec_())

```

### Внешний вид 
![](data:image/png;base64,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)
