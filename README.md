<h1 align="center">⚡ SHANKHARAJ DATTA (1SHAMAY1)</h1>
<h3 align="center">Systems &amp; Silicon Engineer • C++ &amp; SystemVerilog • Low-Level &amp; AI</h3>

<p align="center">
  <img src="https://readme-typing-svg.herokuapp.com?size=22&duration=3500&color=00A3FF&center=true&vCenter=true&width=700&lines=RTL+Design+%26+Silicon+Architect;Embedded+Systems+%26+Driver+Developer;Gameplay+Systems+%26+Physics+Engineer;C%2B%2B+%26+SystemVerilog+Enthusiast;Building+High-Performance+Swarms" />
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/shankharaj-datta-45921a28a/" target="_blank"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-0077B5?style=flat&logo=linkedin&logoColor=white" /></a>
  <img alt="Followers" src="https://img.shields.io/github/followers/1SHAMAY1?label=Followers&style=social" />
  <img alt="Stars" src="https://img.shields.io/github/stars/1SHAMAY1?label=Stars&style=social" />
  <img alt="Profile Views" src="https://komarev.com/ghpvc/?username=1SHAMAY1&color=blue&label=Views" />
</p>

---

# 🧩 About Me
I design **high-performance systems** across the stack—from synthesizable **RTL SoC interconnects** and **SIMT GPU architectures** to **bare-metal C drivers**, **data-oriented physics engines (ECS)**, and **distributed AI swarms**.

# 🛠 Tech Stack
| Area | Technologies |
| --- | --- |
| **Languages &amp; HDLs** | ![C++](https://img.shields.io/badge/C%2B%2B-00599C?style=flat&logo=cplusplus&logoColor=white) ![SystemVerilog](https://img.shields.io/badge/SystemVerilog-1A5F7A?style=flat) ![C](https://img.shields.io/badge/C-A8B9CC?style=flat&logo=c&logoColor=white) ![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white) |
| **Hardware &amp; VLSI** | ![AXI4](https://img.shields.io/badge/AXI4_Protocol-007ACC?style=flat) ![Yosys](https://img.shields.io/badge/Yosys_Synthesis-FF6B6B?style=flat) ![Riviera Pro](https://img.shields.io/badge/Riviera_PRO-00A86B?style=flat) ![Bare-Metal C](https://img.shields.io/badge/Bare--Metal_C-8A2BE2?style=flat) ![MMIO](https://img.shields.io/badge/MMIO-D2A200?style=flat) |
| **Engines &amp; AI** | ![UE5](https://img.shields.io/badge/Unreal_Engine_5-313131?style=flat&logo=unrealengine&logoColor=white) ![OpenGL](https://img.shields.io/badge/OpenGL-5586A4?style=flat&logo=opengl&logoColor=white) ![CUDA](https://img.shields.io/badge/CUDA-76B900?style=flat&logo=nvidia&logoColor=white) ![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=flat&logo=pytorch&logoColor=white) ![Raylib](https://img.shields.io/badge/Raylib-1E78C7?style=flat) |
| **Paradigms** | ![OOP](https://img.shields.io/badge/OOPs-007ACC?style=flat) ![DOD/ECS](https://img.shields.io/badge/DOD_/_ECS-00A86B?style=flat) ![SIMT](https://img.shields.io/badge/SIMT_/_Vector-8A2BE2?style=flat) ![Deep Learning](https://img.shields.io/badge/Deep_Learning-E34F26?style=flat) |

---

# 🚀 Featured Projects

| Track | Project | Summary | Stack |
| --- | --- | --- | --- |
| **Silicon** | [🌐 **UMA SoC Interconnect**](https://github.com/1SHAMAY1/UMA_SoC_Interconnect) | 2×1 AXI4 crossbar + unified memory controller with GPU-priority arbitration | `SystemVerilog` `AXI4` |
| **Silicon** | [🏎️ **GPU Compute Core**](https://github.com/1SHAMAY1/GPU_Compute_Core) | 32-lane SIMT SM paired with a hardware Ray-Tracing Compute Unit (RTCU) | `SystemVerilog` `SIMT` |
| **Drivers** | [💻 **Graphics Driver API**](https://github.com/1SHAMAY1/Graphics_Driver_API) | Bare-metal C GPU driver with MMIO registers and 256-entry command ring buffer | `C` `MMIO` |
| **Physics** | [⚡ **Velox**](https://github.com/1SHAMAY1/Velox) | Data-oriented 2D physics engine with custom ECS, XPBD solver &amp; spatial hash grid | `C++` `ECS` `Raylib` |
| **Engines** | [🦾 **Character Locomotion**](https://github.com/1SHAMAY1/Plugin-CharacterLocomotionSystem) | UE5 procedural &amp; physics-based parkour plugin (vault, climb, mantle, wall-run) | `UE5` `C++` |
| **AI** | [🕸️ **SYNAPSE**](https://github.com/1SHAMAY1/SYNAPSE) | Decentralized swarm intelligence framework with consensus &amp; async routing | `AI` `Swarm` |
| **AI** | [🧬 **CORTEX**](https://github.com/1SHAMAY1/CORTEX) | GPU-accelerated multi-agent swarm research platform (SEMAL + SQLite vault) | `PyTorch` `CUDA` |
| **ML** | [🔋 **AI Battery Health**](https://github.com/1SHAMAY1/AI_Battery_Health) | LSTM/GRU predictive diagnostics for Li-ion SoH, RUL &amp; thermal risk | `Python` `DL` |

<details>
<summary><b>📋 Technical specs &amp; architecture details</b> (click to expand)</summary>

- **UMA SoC Interconnect** – `uma_soc_top` links `axi4_crossbar` (32-bit addr, 256-bit data) to `axi4_uma_controller`. Fixed-priority arbiter favors GPU (`M1`, ID `4'h2`) over CPU (`M0`, ID `4'h1`); supports `s_axi_awburst = 2'b01`, `s_axi_awsize = 3'b101` burst transactions.
- **GPU Compute Core &amp; RTCU** – `gpu_top` connects `gpu_sm_core` (`WARP_SIZE = 32`, 256-reg VRF, opcode `7'h7B`) to `rtcu_core` FSM (`FETCH_BVH`, `INT_BOX`, `FETCH_TRI`, `INT_TRI`) over a 256-bit unified memory port.
- **Graphics Driver API** – 32-byte aligned `gpu_cmd_ring_t` at `0x40000000` (256 entries); MMIO map at `0x80000000` (Doorbell `+0x00`, Status `+0x04`, Ring `+0x08`, Head `+0x0C`, Tail `+0x10`); exposes `gpu_init`, `gpu_push_command`, `gpu_ring_doorbell`, `gpu_dispatch_raytracing` (`0x02`).
- **Velox** – Cache-friendly ECS, XPBD constraint solver, `O(N)` spatial hash broadphase, real-time Raylib demo.
- **Character Locomotion System** – Modular C++ runtime parkour pipeline blending keyframe animations with physical constraints.
- **SYNAPSE** – Decentralized workload distribution, lightweight state sync, self-healing task routing, async event pipeline.
- **CORTEX** – Hybrid SEMAL (PyTorch/CUDA), elite peer imitation + genetic crossover/mutation, batched GPU inference with broad-phase raycast filtering, SQLite checkpoint persistence.
- **AI Battery Health** – LSTM/GRU temporal degradation modeling combined with thermal/voltage profiles for runaway risk prediction.

</details>

---

# 📊 GitHub Stats &amp; Activity

<p align="center">
  <b>Top languages:</b> C++ • SystemVerilog • C • Python • GLSL/HLSL
</p>

<p align="center">
  <img src="https://streak-stats.demolab.com?user=1SHAMAY1&theme=tokyonight&hide_border=true&background=0D1117" alt="GitHub Streak" width="49%" />
  <img src="https://github-readme-activity-graph.vercel.app/graph?username=1SHAMAY1&bg_color=0D1117&color=00A3FF&line=00A3FF&point=FFFFFF&area=true&hide_border=true&hide_title=true" alt="Activity Graph" width="49%" />
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/1SHAMAY1/1SHAMAY1/output/rgb-graph.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/1SHAMAY1/1SHAMAY1/output/rgb-graph.svg">
    <img alt="Animated Contribution Graph" src="https://raw.githubusercontent.com/1SHAMAY1/1SHAMAY1/output/rgb-graph.svg" width="100%">
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/1SHAMAY1/1SHAMAY1/output-3d/profile-night-view.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/1SHAMAY1/1SHAMAY1/output-3d/profile-gitblock.svg">
    <img alt="3D Commit Graph" src="https://raw.githubusercontent.com/1SHAMAY1/1SHAMAY1/output-3d/profile-night-view.svg" width="100%">
  </picture>
</p>

---

<p align="center"><b>🎯 Currently building:</b> wider SIMT GPU matrix pipelines • multi-threaded Velox solvers • Swarm robotics &amp; edge AI</p>
<h4 align="center">⭐ If you like my work, consider starring a repository!</h4>
