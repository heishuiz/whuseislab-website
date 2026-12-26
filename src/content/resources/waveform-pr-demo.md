---
title: 用 Python 绘制 Ricker 子波
description: 用 NumPy 合成一个主频为 8 Hz 的 Ricker 子波，并用 Matplotlib 绘图。
section: software
---

## 绘制合成波形

在装有 NumPy 和 Matplotlib 的 Python 环境中运行以下代码。横轴为相对于波峰的时间，纵轴为归一化振幅。示例使用合成信号，无需下载观测数据。

```python
import matplotlib.pyplot as plt
import numpy as np

f = 8.0  # 主频，单位为 Hz
t = np.linspace(-0.5, 0.5, 501)
a = (np.pi * f * t) ** 2
wave = (1 - 2 * a) * np.exp(-a)

plt.plot(t, wave)
plt.xlabel("Time (s)")
plt.ylabel("Normalized amplitude")
plt.grid(alpha=0.3)
plt.show()
```

波形关于 0 秒左右对称，中心峰值为 1。把 `f` 改为 `16.0` 再运行一次，可以看到主峰变窄。
