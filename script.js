class ContextMaze {
  constructor(name) {
    this.name = name;

    const originalLog = this.log;
    const originalDelayedLog = this.delayedLog;

    this.log = function () {
      return originalLog.call(this);
    };

    this.delayedLog = function () {
      return originalDelayedLog.call(this);
    };

    this.log.boundVersion = originalLog.bind(this);
    this.delayedLog.boundVersion = originalDelayedLog.bind(this);
  }

  log() {
    console.log(this.name);
  }

  delayedLog() {
    const self = this;
    setTimeout(function () {
      console.log(self.name);
    }, 1000);

    setTimeout(() => {
      console.log(this.name);
    }, 1000);

    setTimeout(
      function () {
        console.log(this.name);
      }.bind(this),
      1000
    );
  }

  nested(fn) {
    if (fn.boundVersion) {
      return fn.boundVersion();
    }
    return fn.call(this);
  }

  static createChained() {
    const a = new ContextMaze("A");
    const b = new ContextMaze("B");

    a.nested(b.log);
    b.nested(a.delayedLog);
  }
}

const a = new ContextMaze("A");
const b = new ContextMaze("B");

a.log();
b.log();
a.nested(b.log);
b.nested(a.delayedLog);
const lost = a.log;
lost.call(b);
