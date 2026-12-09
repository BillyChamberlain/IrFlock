// bench/table-bench.js: the State Table for bench pairs, in code.
//
// bench.html loads this file instead of table.js, so a bench pair's rows live
// here. Same format as table.js: signals are the numbers sense-serial.js writes
// (each 0 to 1, named in its SIGNALS), states are checked top to bottom and the
// first true row wins.
//
// hold is in seconds: how long a rule must stay true before the state changes.
// It is a tradeoff you choose per row. A short hold feels instant but flickers
// when a reading wobbles near its line; a long hold is calm but slow.
// Keep "asleep" last, so it catches everything the other rows miss.

window.TABLE = {
  // AAAAAH: the Nano (bench/bench.ino) already decides the name and its hold,
  // and prints it as "name 0/1/2". The page shows that same name.
  signals: ['present', 'loud', 'monster', 'stranger'],

  states: [
    { name: 'monster',  when: s => s.monster > 0.5,  hold: 0 },
    { name: 'stranger', when: s => s.stranger > 0.5, hold: 0 },
    { name: 'alone',    when: s => s.monster < 0.5 && s.stranger < 0.5, hold: 0.3 },
  ],
};
