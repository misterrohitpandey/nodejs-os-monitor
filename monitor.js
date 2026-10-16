import os from "node:os";
import Chalk from "chalk";

function Monitor() {
  // Total old memory time
  const oldCPUs = os.cpus();

  // Total new memory time after 1 second
  // Map through new memory and call another function in new key.
  // New function will total time and will subtract ideal time from total time to get utilized time
  setTimeout(() => {
    const newCPUs = os.cpus();

    const CPUUsage = newCPUs.map((cpu, i) => {
      return {
        core: i,
        usage: CalculateUsage(oldCPUs[i], cpu) + "%",
      };
    });

    console.clear();
    console.log(Chalk.bgMagenta("====== System Monitor ======"));
    console.table(CPUUsage);

    const usedMemory = os.totalmem() - os.freemem();
    
    console.log(
      `Total Memory: ${Chalk.blueBright(`${os.totalmem() / (1024 * 1024 * 1024).toFixed(2)} GB`)}`,
    );

    console.log(
      `Memory Used:`,
      usedMemory / (1024 * 1024 * 1024).toFixed(2) > 10
        ? Chalk.redBright(`${usedMemory / (1024 * 1024 * 1024).toFixed(2)} GB`)
        : Chalk.yellowBright(`${usedMemory / (1024 * 1024 * 1024).toFixed(2)} GB`)
    );

    console.log(
      `Free Memory: ${Chalk.greenBright(`${os.freemem() / (1024 * 1024 * 1024).toFixed(2)} GB`)}`,
    );
  }, 1000);
}

function CalculateUsage(oldCPU, newCPU) {
  const oldCPUTimeTotal = Object.values(oldCPU.times).reduce(
    (acc, time) => acc + time,
    0,
  );
  const newCPUTimeTotal = Object.values(newCPU.times).reduce(
    (acc, time) => acc + time,
    0,
  );

  const totalTime = newCPUTimeTotal - oldCPUTimeTotal;
  const idleTime = newCPU.times.idle - oldCPU.times.idle;
  const usedTime = totalTime - idleTime;

  const usage = (usedTime / totalTime) * 100;
  return usage.toFixed(2);
}

setInterval(Monitor, 1000);
