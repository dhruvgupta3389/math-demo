// Short names are explained at the bottom of this file.
const $ = u => document.getElementById(u);
const t = 0.03;
const isClose = (g, h, i) => Math.abs(g - h / i) <= t;
console.assert(isClose(0.5, 1, 2) && isClose(0.76, 3, 4) && !isClose(0.6, 3, 4), "isClose self-check failed");

let a, b, c, d = 0, e = 0, f = 0;

function tick(j, k, l = "") {
  const m = document.createElement("div");
  m.className = "tick " + l;
  m.style.left = j * 100 + "%";
  const n = document.createElement("span");
  n.textContent = k;
  m.append(n);
  $("line").append(m);
}

function next() {
  const o = Math.min(12, 4 + f);
  const p = a / b;
  do {
    b = 2 + Math.floor(Math.random() * (o - 1));
    a = 1 + Math.floor(Math.random() * (b - 1));
  } while (a / b === p);
  c = false;
  $("question").textContent = a + "/" + b;
  $("line").replaceChildren();
  tick(0, "0");
  tick(1, "1");
  $("guess").value = 0;
  $("guess").disabled = false;
  $("message").textContent = "";
  $("action").textContent = "Check";
}

function check() {
  const q = Number($("guess").value);
  const r = isClose(q, a, b);
  c = true;
  e++;
  d += r;
  f = r ? f + 1 : 0;
  for (let s = 1; s < b; s++) tick(s / b, s === a ? a + "/" + b : "", s === a ? "target" : "");
  $("guess").disabled = true;
  $("message").textContent = (r ? "Correct! " : q < a / b ? "A bit too far left. " : "A bit too far right. ")
    + "Cut the line into " + b + " equal parts and count " + a + " from zero.";
  $("score").textContent = "Score " + d + "/" + e + " · Streak " + f;
  $("action").textContent = "Next";
}

$("action").addEventListener("click", () => c ? next() : check());
next();

/* MEANING OF THE SHORT NAMES

   Used everywhere
   $  = find an element by its id
   t  = tolerance (how close a guess must be to count as correct)
   a  = numerator (top number of the fraction)
   b  = denominator (bottom number of the fraction)
   c  = answered (true after Check is pressed)
   d  = number of right answers
   e  = number of questions played
   f  = streak (right answers in a row)

   In $
   u  = element id

   In isClose
   g  = guess
   h  = numerator
   i  = denominator

   In tick (draws one mark on the line)
   j  = position, from 0 to 1
   k  = label text
   l  = extra CSS class
   m  = the mark element
   n  = the label element

   In next (loads a new question)
   o  = largest denominator allowed now
   p  = value of the previous fraction

   In check (marks the answer)
   q  = the student's guess
   r  = result (true if correct)
   s  = loop counter for the equal parts
*/
