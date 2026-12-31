---
layout: post
title: "Homotopy Type Theory, Part 4: Mere Propositions"
subtitle: "What if it only matters that there is a proof, and not which one?"
description: "Why type theory can prove that not every point of a circle can be reached, and how propositional truncation says what was really meant."
date: 2026-12-29 22:00:00 -0800
tags: [mathematics]
featured: true
series: type-theory
part: 4
short_title: "Mere Propositions"
---
*This is the sequel to [Part 1, on proofs of equality and the univalence axiom]({% post_url 2026-12-25-type-theory-1-equality-and-univalence %}), [Part 2, on cubical type theory]({% post_url 2026-12-25-type-theory-2-cubical-type-theory %}) and [Part 3, on the circle]({% post_url 2026-12-25-type-theory-3-the-circle %}).*

The Clerk would like to close the file on the circle. He has the two rules that define it, and he has the proof that going around once is different from standing still. But for every shape in his archive there is also a form, and on the form for the circle, two lines are still empty:

> Is the shape in one piece?
>
> If so, state the route from the starting point to every position.

So he has asked the friends to come to his office. Ben takes a pen and writes "yes" in the first line, because anybody can see that a circle is in one piece. The Clerk cannot see it. In his book there is no picture of a circle, there are only the rules for $$\mathsf{base}$$ and for $$\mathsf{loop}$$. He needs a proof.

<!--more-->

## A path to every position

Cleo writes down what they have to prove. A path from $$\mathsf{base}$$ to a position $$x$$ is a proof of $$\mathsf{base}=x$$. The circle is in one piece if there is such a path for every $$x$$, and so she needs an element of this type:

$$(x:\bigcirc)\to(\mathsf{base}=x)$$

This is a machine that receives a position on the circle and sends out a path that leads there. It answers both questions on the form at once, so Cleo is glad to build it.

A machine that starts from the circle has to specify two things, one for $$\mathsf{base}$$ and one for $$\mathsf{loop}(i)$$. The path from $$\mathsf{base}$$ to $$\mathsf{base}$$ is easy, because one can simply stand still, and so she sends out $$\mathsf{refl}$$. For $$\mathsf{loop}(i)$$, she starts at $$\mathsf{base}$$ and goes along $$\mathsf{loop}$$ until she arrives at $$\mathsf{loop}(i)$$ (Figure 1). She hands in the machine, and the Clerk gives it back:

```
error: base != loop j of type ○
```

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-4/1.png" alt="Figure 1: The path that Cleo's machine sends out while the slider is pushed" loading="lazy">
  <figcaption>Figure 1: The path that Cleo's machine sends out while the slider is pushed</figcaption>
</figure>

Cleo pushes the slider herself. When it is at $$0$$, her path does not take a single step, and this agrees with $$\mathsf{refl}$$. As the slider moves, the path becomes longer, and when it is at $$1$$, the path has gone around the whole circle. But at this moment, the position is $$\mathsf{base}$$ again, and for $$\mathsf{base}$$, the machine sends out $$\mathsf{refl}$$. So the Clerk wants to have $$\mathsf{loop}=\mathsf{refl}$$ from her, and only a few days ago, she herself proved that this is wrong.

Ben suggests that she choose something else for $$\mathsf{base}$$. For example, she can begin with the path that makes three turns. Cleo tries it. For $$\mathsf{loop}(i)$$, the machine now makes three turns and then goes on to $$\mathsf{loop}(i)$$, and when the slider arrives at $$1$$, it has made four. With five turns, she gets six. Whatever she chooses at the beginning, there is one turn more at the end.

## Which position cannot be reached?

The Skeptic has been watching her, and he offers to save her the rest of the evening. Suppose that somebody has built this machine, he says. For $$\mathsf{base}$$, it sends out some path, and this path makes $$n$$ turns. Now the position goes around the circle once, and the path that leads to it is pulled along. When the position is back at $$\mathsf{base}$$, the path makes $$n+1$$ turns. But for $$\mathsf{base}$$, the machine sends out a path with $$n$$ turns. So $$n$$ would be equal to $$n+1$$, and this is impossible.

The Clerk checks the proof and stamps it. It is a machine that would turn Cleo's machine into an element of the empty type, and so there is now a sheet in the file with this type and its meaning:

> $$\big((x:\bigcirc)\to(\mathsf{base}=x)\big)\to\bot$$
>
> It is not true that for every position, there is a path from $$\mathsf{base}$$ to it.

Ben thinks that this is absurd. If it is not true, then the Skeptic should show him a position that he cannot reach. The Skeptic chooses $$\mathsf{loop}(i)$$ with the slider somewhere near the beginning, and Ben goes along $$\mathsf{loop}$$ until he is there. The Skeptic chooses a position near the end, and Ben goes there too. After the fifth position, the Skeptic gives up.

"You can reach every position that I name," he says, "and I have proved that you cannot reach every position." He has gone through all the steps again, and nobody has made a mistake. He finds this worse than a mistake.

## What the machine has to choose

Ada takes the drawing of the spiral staircase out of the file. They used it to count turns, she says, and they found out that a path from $$\mathsf{base}$$ to $$x$$ is the same as a point on the staircase directly above $$x$$. So above every position, there are many of these points, one on every floor. Cleo's machine has to choose one of them for each position. When the position goes around the circle, the chosen point moves along the staircase, and after one turn, it has to be back where it began (Figure 2).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-4/2.png" alt="Figure 2: Choosing one path for every position" loading="lazy">
  <figcaption>Figure 2: Choosing one path for every position</figcaption>
</figure>

But on this staircase, one turn always leads to the next floor. So this is what the Skeptic has proved. Nobody can choose a path for every position in such a way that the choices fit together all the way around.

Ben says that he never wanted to choose anything. He goes to the position that the Skeptic names, and he does not care how many turns he makes on the way. Ada thinks that this is exactly the point. The form asks whether there is a path. With $$\mathsf{refl}$$ and with $$\mathsf{loop}$$, the answer for $$\mathsf{base}$$ is the same, and nobody would write two different answers into the first line. But the type that Cleo has written down does not forget which path it was. For days they have worked hard to tell different proofs apart, and now they need a way to say that the difference does not matter.

## Can they add an axiom?

Ben thinks that this is easy. Cleo once added an axiom that makes equivalent types equal, and now they simply add another one:

> Any two proofs of the same statement are equal.

The Clerk looks for the word "statement" in his book and does not find it. In his book, there are only types, and a proof is an element of a type. So he writes down the axiom like this:

> $$\begin{aligned}&(A:\mathsf{Type})\to(x:A)\\&\qquad\to(y:A)\to(x=y)\end{aligned}$$
>
> For every type $$A$$, any two elements of $$A$$ are equal.

With this axiom, the Clerk accepts Cleo's machine, because now he finds a rule that makes $$\mathsf{loop}$$ equal to $$\mathsf{refl}$$. The Skeptic asks him to take out another sheet, which is also in the file. On this one, Cleo used the machine $$\mathsf{Color}$$, which puts squares above the circle, and red and blue change places with every turn. A red square that is moved along $$\mathsf{refl}$$ stays red, and if it is moved along $$\mathsf{loop}$$, it becomes blue (Figure 3). "If the two paths are equal, then red is equal to blue," he says to Ben. "Your axiom proves Cleo's statement, and it proves every false statement too."

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-4/3.png" alt="Figure 3: By Ben's axiom, the two paths are equal, and so red is equal to blue" loading="lazy">
  <figcaption>Figure 3: By Ben's axiom, the two paths are equal, and so red is equal to blue</figcaption>
</figure>

Ben asks the Clerk to cross out the axiom.

## A type whose elements are all equal

Ada still wants the same thing as Ben. For the question on the form, it should make no difference whether one goes around the circle or stands still. But this time, red must not become equal to blue. So she looks for a statement for which the difference between two proofs has never caused any trouble.

She finds one among the numbers. Two natural numbers can be equal in only one way, so $$2=2$$ has only one proof. If Ben and Cleo both prove it, their proofs are equal, and the Clerk does not need an axiom for this. A type $$A$$ in which any two elements are equal is called a **mere proposition**. For such a type, there is a machine of type

$$(x:A)\to(y:A)\to(x=y).$$

This is what Ben's axiom says about all types, and here it is only required of a single one. If a type is a mere proposition, we can only learn whether it has an element, and this is all that the form asks for.

The type $$\mathsf{base}=\mathsf{base}$$ is not a mere proposition, because it has a different element for every number of turns. Ben's axiom said that these elements are equal, although $$\mathsf{Color}$$ can tell them apart. Ada would like to leave this type as it is and put a second one next to it. The second type should have an element whenever the first one has an element, and it should be a mere proposition.

Cleo asks how one can build such a type. An equality is a path, says Ada, so there has to be a path between any two elements of the new type. And they already know how to get a path into a type. When they defined the circle, they began with a point, and then they put a path into the definition. Here they can begin with the elements of the first type, and then put in a path between any two of them.

Cleo likes this, because now she has something to build. She writes a definition that works for every type $$A$$. The new type is written $$\lVert A\rVert$$, and it has two rules:

> First, if $$a$$ is an element of $$A$$, then $$\lvert a\rvert$$ is an element of $$\lVert A\rVert$$.
>
> Second, for any two elements $$x$$ and $$y$$ of $$\lVert A\rVert$$, there is a path from $$x$$ to $$y$$.

For $$\mathsf{base}=\mathsf{base}$$, the first rule puts in one point for every number of turns. Besides $$\mathsf{refl}$$ and $$\mathsf{loop}$$, there is $$\mathsf{loop}^2$$, which goes around twice, $$\mathsf{loop}^{-1}$$, which goes around once in the other direction, and so on. The second rule connects them all (Figure 4).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-4/4.png" alt="Figure 4: The type of paths from base to base, and what the second rule adds to it" loading="lazy">
  <figcaption>Figure 4: The type of paths from base to base, and what the second rule adds to it</figcaption>
</figure>

The Skeptic checks at once whether red is equal to blue again. It is not. The machine $$\mathsf{Color}$$ moves a square along an element of $$\mathsf{base}=\mathsf{base}$$, and in this type, $$\mathsf{refl}$$ and $$\mathsf{loop}$$ are as different as before. The new path does not run between them. It runs between $$\lvert\mathsf{refl}\rvert$$ and $$\lvert\mathsf{loop}\rvert$$, and these are elements of the second type.

Then the Skeptic finds a hole in the picture. There is a path from $$\lvert\mathsf{refl}\rvert$$ to $$\lvert\mathsf{loop}\rvert$$, he says, and another one that leads back. Together they go around once, and he does not have to explain to anybody here that going around once is different from standing still. Cleo points to her second rule. It holds for any two elements, and the positions in the middle of a path are elements too. So the rule connects these as well, and this fills the hole. After a while, Ben also has a proof that it must always be like this. If there is a path between any two elements of a type, then any two paths with the same ends are equal too. (The proof is in the appendix.)

So $$\lVert A\rVert$$ is always a mere proposition. It is called the **propositional truncation** of $$A$$.

## Once around again

Now Cleo writes down the statement a second time:

$$(x:\bigcirc)\to\lVert\mathsf{base}=x\rVert$$

She takes her first machine and changes as little as possible. For $$\mathsf{base}$$, it sends out $$\lvert\mathsf{refl}\rvert$$. For $$\mathsf{loop}(i)$$, it goes along $$\mathsf{loop}$$ until it arrives at $$\mathsf{loop}(i)$$, and it puts this path into the truncation. When the slider arrives at $$1$$, the result is $$\lvert\mathsf{loop}\rvert$$, and the Clerk needs $$\lvert\mathsf{refl}\rvert$$. As before, the two are written differently. But this time, there is a path from one to the other, because the second rule has put it there. Cleo joins it to the end, and the line above the circle closes (Figure 5).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-4/5.png" alt="Figure 5: The same machine, without and with the truncation" loading="lazy">
  <figcaption>Figure 5: The same machine, without and with the truncation</figcaption>
</figure>

The Clerk stamps the sheet, and it says:

> For every position, there is a path from $$\mathsf{base}$$ to it.

The Skeptic puts it next to his own sheet. One of them says that there is a path to every position, the other one says that this is not true, and both have a stamp.

Ada reads out the two types. The Skeptic's sheet is about $$\mathsf{base}=x$$. It says that nobody can state a path for every position. Cleo's sheet is about $$\lVert\mathsf{base}=x\rVert$$, and it only says that there is one. In everyday language, both of them are called "there is a path", and until today, they had only one way to write it down. Now they have two ways, and for the circle, the first statement is false and the second one is true.

## Can the path be taken out again?

Ben is satisfied, but he does not want to stop here. If there is a path to every position, he says, then one can take it out and look at it. He only needs a machine that turns an element of $$\lVert A\rVert$$ into an element of $$A$$, for every type $$A$$:

$$(A:\mathsf{Type})\to\lVert A\rVert\to A.$$

The Skeptic picks up Cleo's sheet. For every position on the circle, he says, he can use Ben's machine to take out the path, and so he can state a path for every position. This contradicts his own proof, which says that this is impossible.

Cleo can also see where such a machine gets stuck. The definition of $$\lVert A\rVert$$ contains paths, and so a machine that receives its elements must also say what it sends out along these paths. Suppose that a machine of type $$\lVert\mathsf{base}=\mathsf{base}\rVert\to\mathbb Z$$ sends out the number of turns. For $$\lvert\mathsf{refl}\rvert$$ it sends out $$0$$, and for $$\lvert\mathsf{loop}\rvert$$ it sends out $$1$$. The two inputs are connected by a path, so the Clerk wants a path from $$0$$ to $$1$$, and there is none (Figure 6, top).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-4/6.png" alt="Figure 6: If two inputs are connected, the results must be connected too" loading="lazy">
  <figcaption>Figure 6: If two inputs are connected, the results must be connected too</figcaption>
</figure>

So one can put a path into this type, says the Skeptic, and then nobody can ask any question about it. He wants to know what it is good for.

There are questions that one can ask, says Cleo. All the results have to be connected by paths, and in a mere proposition they always are (Figure 6, bottom). This gives her a rule, and the Clerk copies it into his book:

> Let $$P$$ be a mere proposition. To build a machine of type $$\lVert A\rVert\to P$$, it is enough to build a machine of type $$A\to P$$.

Ben sees what this means for the circle. Suppose that there is a statement $$P(x)$$ about every position $$x$$, and that it is always a mere proposition. If he has a proof of it at $$\mathsf{base}$$, he can take a path from $$\mathsf{base}$$ to $$x$$ and move the proof along it, and then he has a proof at $$x$$. He does not know which path it is, but by Cleo's rule, he may work with it as if he did. So a mere proposition that is true at $$\mathsf{base}$$ is true on the whole circle, and the Clerk writes this down too:

> Let $$P(x)$$ be a mere proposition for every $$x$$. Then there is a machine of type $$P(\mathsf{base})\to(x:\bigcirc)\to P(x)$$.

## What can be computed with a hidden path?

Until now, only proofs have come out of a truncation, says the Skeptic. He wants to know whether a machine can also compute something with a path that nobody is allowed to see.

Cleo takes the squares above the circle as an example. Above $$\mathsf{base}$$ there are two of them, a red one and a blue one. Above every other position there are also two elements, but there nobody can say which of them is red, because the colors change places with every turn. So she chooses a task for which nobody has to know this. The Skeptic points to an element $$a$$ above some position $$x$$, and her machine sends out the other element $$b$$ (Figure 7). The elements above $$x$$ form the type $$\mathsf{Color}(x)$$, and so the type of her machine is

$$(x:\bigcirc)\to\mathsf{Color}(x)\to\mathsf{Color}(x).$$

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-4/7.png" alt="Figure 7: What lies above the circle, and what Cleo's machine does" loading="lazy">
  <figcaption>Figure 7: What lies above the circle, and what Cleo's machine does</figcaption>
</figure>

Above $$\mathsf{base}$$, this is easy, because the machine only has to exchange red and blue. For any other position $$x$$, Cleo uses a path from $$\mathsf{base}$$ to $$x$$, and her machine works in three steps:

1. It moves the element back along the path to $$\mathsf{base}$$. There, the element is a red or a blue square.
2. It exchanges red and blue.
3. It moves the new square forward along the same path to $$x$$.

Cleo has proved that there is a path to every position. But this path is in the truncation, and the Skeptic asks what happens if it is a different one. He works it out for two paths (Figure 8). Along the first path, his element arrives at $$\mathsf{base}$$ as a red square. The machine exchanges it for a blue one and moves the blue one forward. The second path is like the first one, but it makes one more turn at $$\mathsf{base}$$. On the way back, this turn changes the red square into a blue one, and so the machine exchanges blue for red. On the way forward, the turn changes the red square into a blue one again. From there, everything is as before, and the same element comes out.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-4/8.png" alt="Figure 8: Two different paths, and the same result" loading="lazy">
  <figcaption>Figure 8: Two different paths, and the same result</figcaption>
</figure>

So the result does not depend on the path. The Clerk is not allowed to accept this yet. He may only use a path from the truncation if the result lies in a mere proposition, and $$\mathsf{Color}(x)$$ is not one, because it has two different elements. Cleo changes the machine a little, so that it also sends out a proof that $$b$$ is different from $$a$$:

$$\begin{aligned}&(x:\bigcirc)\to(a:\mathsf{Color}(x))\\&\qquad\to(b:\mathsf{Color}(x))\times(b\neq a)\end{aligned}$$

Now the result is a pair, and because there is only one element that is different from $$a$$, there is only one such pair. This means that the result lies in a mere proposition. (The details are in the appendix.) The Clerk stamps the machine.

The Skeptic chooses a position in the middle and points to one of the two elements. The machine sends out the other one. He puts this one in as well, and the first one comes back. Then he asks which path the machine has used. Nobody can tell him, says Cleo, and he would not notice any difference.

## Closing

It has become late, and the Clerk takes out the form again. In the first line, there is already Ben's "yes". The Clerk puts Cleo's sheet behind it, and now it is proved.

Then he comes to the second line, where he has to state the route to every position. He looks at the Skeptic's sheet, on which he has put a stamp himself, and it says that nobody can do this. He looks at Cleo's sheet, on which he has put a stamp too. He thinks about it for some time. Then he writes into the second line: "There is one."

The Skeptic reads it and says that this is not a route. The Clerk agrees with him, but it is the only answer that does not contradict any of his sheets. He puts the form into the file and closes it.

On the way out, Ada says that they have to be more careful from now on. Whenever they write down that there is something, they have to decide whether they want to have the thing itself, or only want to know that there is one.

The Skeptic has one more question, as always. The truncation forgets everything except whether there is an element, he says. Is it possible to forget a little less? For example, one could keep the different elements of a type, and only forget that two of them can be equal in different ways.

Ada is sure that this is possible, and Cleo wants to go back in and write down the definition. But the Clerk has already locked the door.

## Appendix: why there are no holes

When the Skeptic found a hole in the picture of the truncation, Ben proved that in a mere proposition, any two paths with the same ends are equal. His proof works like this. Let $$h(x,y)$$ be the path from $$x$$ to $$y$$ that is given for any two elements, and fix an element $$a$$. We show that every path $$p$$ from $$x$$ to $$y$$ is equal to the path that goes back from $$x$$ to $$a$$ along $$h(a,x)$$, and then from $$a$$ to $$y$$ along $$h(a,y)$$. By path induction, we only have to check this if $$y$$ is $$x$$ and $$p$$ is $$\mathsf{refl}$$. Then the path goes back along $$h(a,x)$$ and then forward along the same path, and this is equal to $$\mathsf{refl}$$. So every path from $$x$$ to $$y$$ is equal to the same path, which does not depend on $$p$$, and so any two of them are equal.

## Appendix: how Cleo's last machine is built

Cleo's last machine receives a position $$x$$ and an element $$a$$ above it, and it sends out the other element $$b$$ together with a proof of $$b\neq a$$. The type of these pairs is a mere proposition, for two reasons:

- The second component, $$b\neq a$$, is short for $$(b=a)\to\bot$$. Two machines of this type are equal if they give equal results for every input, and any two elements of $$\bot$$ are equal, because there are none. So $$b\neq a$$ is a mere proposition, and two results are equal as soon as their first components are equal.
- There is at most one $$b$$ that is different from $$a$$. Above $$\mathsf{base}$$, this is true because there are only two squares. "There is at most one" is itself a mere proposition, and so by Ben's rule, it is true on the whole circle.

Now the machine can be built like this:

1. In the story, Cleo moves $$a$$ back to $$\mathsf{base}$$, exchanges the colors and moves the result forward again. This gives a machine that needs a path. It turns an element of $$\mathsf{base}=x$$ into an element $$b$$ above $$x$$. After the exchange, the new square is different from the old one, and this proof is moved forward to $$x$$ together with the square.
2. By Cleo's rule, this gives a machine that starts from $$\lVert\mathsf{base}=x\rVert$$, because the result lies in a mere proposition.
3. Cleo's stamped sheet contains an element of $$\lVert\mathsf{base}=x\rVert$$ for every $$x$$. She puts it into the machine, and nothing is missing any more.

## Notes

- **"There is".** In the first article, "there is an $$n$$ with $$P(n)$$" was a dependent sum, and an element of it contains the number $$n$$. With the truncation, there is a second way to say it, $$\lVert\sum_n P(n)\rVert$$, which only says that there is one. In the same way, "$$A$$ or $$B$$" can be $$A+B$$ or $$\lVert A+B\rVert$$. The second meaning is closer to the way in which mathematicians usually speak.
- **What Cleo's first machine would do.** A type in which one can state a path from one fixed element to every element is called **contractible**. Such a machine would pull all the positions along their paths into $$\mathsf{base}$$ at the same time, and the whole shape would shrink to a point. So the Skeptic's sheet says that the circle cannot be shrunk to a point, which is another way to say that it has a hole. Cleo's sheet, with the truncation, says that the circle is **connected**.
- **The number of turns.** In the Skeptic's proof, the path that belongs to $$x$$ is moved while $$x$$ goes once around the circle. Moving a path from $$\mathsf{base}$$ to $$x$$ along $$\mathsf{loop}$$ means joining $$\mathsf{loop}$$ to its end. So the number of turns becomes larger by one.
- **"There is at most one".** That a type is a mere proposition is a statement about this type, and it is written $$(x:A)\to(y:A)\to(x=y)$$. This type is itself a mere proposition, and the proof uses the appendix and function extensionality.
- **The machine that sends out the other element.** It can also be built without the truncation, by the rule for machines that start from the circle. One then has to check that exchanging the colors gives the same result before and after a turn, and this is what the Skeptic has worked out.
- **Machines that take an element out.** There is no machine that turns an element of $$\lVert A\rVert$$ into an element of $$A$$ for every type $$A$$. For some types it is possible, for example if there is a rule that selects one element, whatever has been put in. If there is an $$n$$ with some property that can be checked for each number, one can always find the smallest one.
- **Forgetting less.** What the Skeptic asks for at the end is called the **set truncation**. It keeps the elements of a type, and it makes any two paths with the same ends equal.
- **The law of excluded middle.** If we required an element of $$A+(A\to\bot)$$ for every type $$A$$, we could take elements out of every truncation, and this contradicts the Skeptic's sheet. If we only require it for mere propositions, there is no contradiction. This was shown by a model that goes back to Vladimir Voevodsky. But then it is an axiom, and there is no way to compute with it in general.
- **Proof assistants.** In Lean, statements are kept apart from other types from the beginning, and any two proofs of a statement are equal by definition. Equality is such a statement there, so a circle with a $$\mathsf{loop}$$ that is different from $$\mathsf{refl}$$ cannot be defined in the way of the previous article. In homotopy type theory, whether a type is a mere proposition is something that can be proved.
- **Checked by a computer.** The arguments in this article have been checked in Cubical Agda. The machine that the Clerk gives back to Cleo is rejected there with this error, and for a red square above $$\mathsf{base}$$, the last machine computes blue.

## References

- The Univalent Foundations Program, *Homotopy Type Theory: Univalent Foundations of Mathematics*, 2013, chapters 3 and 6: <https://homotopytypetheory.org/book/>
- Krzysztof Kapulkin, Peter LeFanu Lumsdaine, *The Simplicial Model of Univalent Foundations (after Voevodsky)*, 2021: <https://arxiv.org/abs/1211.2851>
- The Cubical Agda standard library: <https://github.com/agda/cubical>
