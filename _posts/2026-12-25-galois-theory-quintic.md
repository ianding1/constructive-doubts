---
layout: post
title: "Galois Theory: Why Some Quintic Equations Have No Solution in Radicals"
subtitle: "If the roots of an equation are hidden, can anyone tell which is which?"
description: "What the symmetries of the roots of an equation say about its solutions, and why some quintic equations cannot be solved in radicals while others can."
date: 2026-12-25 00:01:00 -0800
tags: [algebra]
featured: true
---
A quadratic equation has a formula for its roots. So do cubic and quartic equations, and all of these formulas use only addition, subtraction, multiplication, division and the taking of roots. Three friends, Ada, Ben and Cora, have been discussing this, and they have agreed on a claim:

> For any equation with rational coefficients, the roots can be written down starting from the rational numbers, using only addition, subtraction, multiplication, division and roots.

A root written in this way is called a **solution in radicals**. Degrees three and four have already been done, the friends say, so degree five can only be more work, and sooner or later someone will find a method. The fourth person at the table, whom everyone calls the Skeptic, thinks that something will go wrong at degree five.

But how could they settle such a question? If the friends try many methods and fail, that does not show that success is impossible, and the Skeptic cannot check every formula that anyone might write. So he proposes that they leave aside the question of how to write a root and ask something else instead. Suppose the roots of an equation are hidden. Can the friends work out which root is where?

The question looks simple, but the answer decides whether the claim is true. The theory it leads to is **Galois theory**.

<!--more-->

## The rules of the game

They agree on the following rules (Figure 1):

- The Skeptic chooses an equation and hides its roots behind blocks of different colors, one root behind each block. The friends know what the roots are, but not which root is behind which block.
- The friends have a bag, which holds the numbers they are allowed to use. At first, it holds all the rational numbers. Using the blocks and the numbers in the bag, they may write any equation with addition, subtraction, multiplication and division, and ask whether it is true.
- The questions are answered by a Clerk, who goes strictly by the rules. He says whether the equation is true or false, and nothing more.

<figure>
  <img src="{{ site.baseurl }}/images/posts/galois-theory-quintic/1.png" alt="Figure 1: The bag, the blocks and the questions" loading="lazy">
  <figcaption>Figure 1: The bag, the blocks and the questions</figcaption>
</figure>

The claim allows roots to be taken, so when they need to, the friends may also put a root of a number into the bag. This connects recognizing a root with writing it down. If some root really can be written with arithmetic and radicals, then by taking those radicals the friends can get that root into the bag, and simply ask whether the red block is equal to it. In the other direction, if no amount of taking roots lets them recognize what is behind the blocks, then no such formula exists.

For the first game, the Skeptic chooses

$$x^4-4=0.$$

Its four roots are $$\sqrt2$$, $$-\sqrt2$$, $$\sqrt2\,i$$ and $$-\sqrt2\,i$$, hidden behind red, blue, green and orange blocks. Since $$\sqrt2$$ is not rational, it is not in the bag, and it cannot be used in a question directly. Cora thinks for a moment and asks:

$${\textcolor{red}{\blacksquare}}^2=2\ ?$$

True, says the Clerk. Cora announces at once that the red block is $$\sqrt2$$.

The Skeptic now swaps the numbers behind the red and blue blocks, and asks the Clerk to check the same question again. The Clerk checks and says that it is still true. If the number behind the red block had been $$-\sqrt2$$, Cora would have received exactly the same answer. So how can she be sure that it is $$\sqrt2$$?

Cora asks a few more questions: whether red plus blue is $$0$$, and whether red times blue is $$-2$$. Both are true, but after the Skeptic's swap, both are still true (Figure 2).

<figure>
  <img src="{{ site.baseurl }}/images/posts/galois-theory-quintic/2.png" alt="Figure 2: The Skeptic swaps the numbers in the red and blue blocks" loading="lazy">
  <figcaption>Figure 2: The Skeptic swaps the numbers in the red and blue blocks</figcaption>
</figure>

Rearranging the numbers among the blocks in this way is called a **permutation**. The Skeptic's method is to produce a permutation that leaves the answer to every question unchanged. As long as he has one, the friends cannot say that they have recognized the roots.

Ada thinks they should not look at one block at a time, but should first find out how many possibilities there are. Four roots can be placed behind four blocks in

$$4\times3\times2\times1=24$$

ways. Call each arrangement a possible **world**. There are 24 of them at first, and the friends do not know which one they are in, but each answer rules some of them out. Ada asks about the square of every block and learns that

$${\textcolor{red}{\blacksquare}}^2={\textcolor{blue}{\blacksquare}}^2=2,\qquad {\textcolor{green}{\blacksquare}}^2={\textcolor{orange}{\blacksquare}}^2=-2.$$

So red and blue are $$\pm\sqrt2$$, green and orange are $$\pm\sqrt2\,i$$, and only 4 of the 24 worlds are left. Cora wants to go on asking, but Ben thinks that no further question will help. All they really know about the four blocks is their sums and products:

$$\begin{aligned}&{\textcolor{red}{\blacksquare}}+{\textcolor{blue}{\blacksquare}}=0,\quad {\textcolor{red}{\blacksquare}}\times{\textcolor{blue}{\blacksquare}}=-2,\\&{\textcolor{green}{\blacksquare}}+{\textcolor{orange}{\blacksquare}}=0,\quad {\textcolor{green}{\blacksquare}}\times{\textcolor{orange}{\blacksquare}}=2.\end{aligned}$$

Every other true equation can be derived from these. For example, substituting $${\textcolor{blue}{\blacksquare}}=-{\textcolor{red}{\blacksquare}}$$ into $${\textcolor{red}{\blacksquare}}\times{\textcolor{blue}{\blacksquare}}=-2$$ gives $${\textcolor{red}{\blacksquare}}^2=2$$. The order of the terms does not matter in a sum or a product, so when the numbers in red and blue are swapped, these equations do not change, and neither does anything derived from them. The same holds for green and orange. The 4 remaining worlds differ by exactly these swaps, so with rational numbers alone the friends can never tell them apart.

This is where the friends take a root for the first time. They put $$\sqrt2$$ into the bag and ask whether the red block is equal to $$\sqrt2$$. Now, if the Skeptic swapped red and blue again, the answer would change, so he has to give up that permutation, and 2 worlds are left. The friends then put in $$\sqrt{-1}$$, which is $$i$$, and ask whether the green block is equal to $$\sqrt2\,i$$. Only 1 world is left (Figure 3). The Skeptic has no permutation to offer, and the friends have recognized every root.

<figure>
  <img src="{{ site.baseurl }}/images/posts/galois-theory-quintic/3.png" alt="Figure 3: The possible worlds go from 24 down to 1" loading="lazy">
  <figcaption>Figure 3: The possible worlds go from 24 down to 1</figcaption>
</figure>

## Some differences are better hidden

For the second game, the Skeptic chooses a cubic equation:

$$x^3-3x+1=0.$$

It has three real roots, $$2\cos40^\circ$$, $$2\cos80^\circ$$ and $$2\cos160^\circ$$, hidden behind red, blue and green blocks. There are 6 possible worlds.

Cora begins as before, asking whether the square of each block is equal to some rational number. The answer is always no. She asks about the sum and the product of the three blocks, and the Clerk says that the sum is $$0$$ and the product is $$-1$$, but these do not depend on the order, so no rearrangement affects them. The Skeptic concludes that the friends cannot rule out any of the 6 worlds, and that he can keep all 6 permutations.

Ben is in no hurry to ask anything, and first he does some calculation on paper. Among the angles $$40^\circ$$, $$80^\circ$$, $$160^\circ$$, each is twice the one before, and there is a double-angle formula for the cosine:

$$(2\cos\theta)^2=2\cos2\theta+2.$$

So there should be a hidden order among the three roots. He asks:

$${\textcolor{red}{\blacksquare}}^2={\textcolor{blue}{\blacksquare}}+2\ ?$$

True, says the Clerk. The Skeptic swaps the numbers in red and blue, as he has done before, and this time the Clerk says that it is no longer true.

Figure 4 shows all 6 worlds. The equation is true in 3 of them and false in the other 3. So whatever the Clerk answers, only 3 worlds are left, and the swaps that the Skeptic thought he could use have all been exposed.

<figure>
  <img src="{{ site.baseurl }}/images/posts/galois-theory-quintic/4.png" alt="Figure 4: One equation divides the six worlds into two halves" loading="lazy">
  <figcaption>Figure 4: One equation divides the six worlds into two halves</figcaption>
</figure>

The Skeptic still has other permutations, however. He rotates the numbers in the three blocks, passing the number in red to blue, the one in blue to green, and the one in green to red. The Clerk checks and says that the answer has not changed. In the remaining worlds, $${\textcolor{blue}{\blacksquare}}^2={\textcolor{green}{\blacksquare}}+2$$ and $${\textcolor{green}{\blacksquare}}^2={\textcolor{red}{\blacksquare}}+2$$ are true as well, so the three blocks are in exactly the same position. With rational numbers alone, the friends cannot get any further.

## The Skeptic's permutations

Cora is losing patience. Each time, the friends work hard to find a question, and the Skeptic answers it by producing yet another permutation. She asks him to say clearly which permutations he has and to hand all of them to the Clerk for checking.

The Skeptic says there is no need to check them one by one. Take the first game, $$x^4-4=0$$. After the questions about squares, he needs the Clerk to check only two permutations:

- **A**: swap the numbers in red and blue.
- **B**: swap the numbers in green and orange.

The friends cannot detect A, which means that after A is done, the answer to every question is the same. They cannot detect B either. So if A is done and then B, neither step changes any answer, and the two together do not change any answer. "Both A and B" is therefore another undetectable permutation. Counting the permutation that does nothing, there are four in all (Figure 5).

<figure>
  <img src="{{ site.baseurl }}/images/posts/galois-theory-quintic/5.png" alt="Figure 5: Four worlds and four permutations" loading="lazy">
  <figcaption>Figure 5: Four worlds and four permutations</figcaption>
</figure>

Ada turns this into a few rules. The permutations that the friends cannot detect, taken all together, always satisfy the following:

- Doing one and then another gives a permutation that is also among them.
- Each of them can be undone, and the permutation that undoes it is also among them.
- Doing nothing counts as one of them.

A collection of permutations that satisfies these rules is called a **group**. The group that comes from an equation in this way is its **Galois group**. Put simply, it consists of all the permutations that the Skeptic can still use.

This also tells us how many worlds are left. Starting from any one of the remaining worlds, each permutation in the group leads to a remaining world, different permutations lead to different worlds, and every remaining world can be reached. So the number of worlds is equal to the number of permutations in the group. In the first game, the red-blue swap and the green-orange swap are independent, and each may be done or not done. This group is written $$C_2\times C_2$$ and has 4 permutations. In the second game, the group comes from rotating the numbers in the three blocks. It is written $$C_3$$ and has 3 permutations.

It is now clear what the two sides are working on. The friends want to make the group smaller, until only "do nothing" is left, and the Skeptic wants to keep as many permutations in it as he can.

## The larger the bag, the smaller the group

The friends have already used one way of making the group smaller, which is to add new numbers to the bag. Ada wants to understand it better.

Since the friends can add, subtract, multiply and divide, any result calculated from numbers in the bag may be used as well, and we may as well suppose that it was in the bag from the start. A bag of numbers like this is called a **field**. All the rational numbers together form a field, written $$\mathbb{Q}$$. The more numbers there are in the bag, the more questions can be asked, and the fewer permutations the Skeptic can use. So the larger the field, the smaller the group.

The equation for the third game is $$x^3-2=0$$. Its three roots are $$\sqrt[3]{2}$$, $$\omega\sqrt[3]{2}$$ and $$\omega^2\sqrt[3]{2}$$, where

$$\omega=\cos120^\circ+i\sin120^\circ.$$

In the complex plane, multiplying by $$\omega$$ is a counterclockwise rotation by $$120^\circ$$. Three rotations bring everything back, so $$\omega^3=1$$. The three roots therefore form an equilateral triangle, and each possible world can be drawn as a triangle with the red, blue and green blocks at its corners (Figure 6).

With only the rational numbers, the Skeptic can rearrange the three numbers as he likes, and none of the 6 worlds can be ruled out. The friends first add $$\omega$$, which enlarges the field to $$\mathbb{Q}(\omega)$$. Now they can ask

$${\textcolor{blue}{\blacksquare}}=\omega\,{\textcolor{red}{\blacksquare}}\ ?$$

That is, does turning counterclockwise by $$120^\circ$$ take red to blue? The answer tells them whether the three colors are arranged counterclockwise or clockwise. The Skeptic can no longer swap two of them. All he has left is to rotate the whole triangle, which gives 3 worlds. The friends then add $$\sqrt[3]{2}$$ and ask which block is equal to it. The rotations are gone too, and 1 world is left.

<figure>
  <img src="{{ site.baseurl }}/images/posts/galois-theory-quintic/6.png" alt="Figure 6: As the field grows, the number of possible worlds falls" loading="lazy">
  <figcaption>Figure 6: As the field grows, the number of possible worlds falls</figcaption>
</figure>

Ada also notices that the growth of the field can be measured by a number. Every number in $$\mathbb{Q}(\omega)$$ can be written in exactly one way as $$a+b\,\omega$$, where $$a$$ and $$b$$ are rational, so each number is determined by 2 rational numbers. This count is called the **degree** of the field extension, and it is written

$$[\mathbb{Q}(\omega):\mathbb{Q}]=2.$$

In the same way, the field that contains all three roots has degree 6, and $$\mathbb{Q}$$ itself, which has not been extended at all, has degree 1. At every step, the degree times the number of remaining worlds is 6:

$$1\times6=2\times3=6\times1.$$

This is not a coincidence. As long as the added numbers can be calculated from the roots of the equation, whenever the degree is multiplied by some factor, the number of worlds is divided by the same factor. Each time the field is extended, the group loses a corresponding layer.

Cora feels that they are nearly finished. If adding numbers always makes the group smaller, then by adding more and more of them, they will sooner or later leave the Skeptic with no permutations at all.

## Only roots may be added

The Skeptic reminds her that the claim allows only roots to be taken. A number may be added to the bag only if it is a root of some number that is already there. If any number could be added, the friends would simply put in the roots of the equation, and there would be nothing to discuss.

So the question is what kind of layer can be removed by taking one root. A sixth root can be taken as a square root followed by a cube root, so they agree that each step takes a $$p$$-th root where $$p$$ is prime.

To understand this, Ada suggests an equation that is itself about taking a root:

$$x^5=2.$$

Its five roots are evenly spaced on a circle in the complex plane, like a dial with five marks. Starting from any root, multiplying by

$$\zeta=\cos72^\circ+i\sin72^\circ$$

moves one step counterclockwise, to the next root. Five steps return to the start, so $$\zeta^5=1$$, and $$\zeta$$ is a fifth root of $$1$$. Numbers like $$\omega$$ and $$\zeta$$ are called **roots of unity**.

The five roots are hidden behind red, blue, green, orange and purple blocks. With only rational numbers, the friends cannot ask which block is $$\sqrt[5]{2}$$, but they can ask about the ratios between blocks. Suppose Ben has already found out that

$$\frac{ {\textcolor{blue}{\blacksquare}}}{ {\textcolor{red}{\blacksquare}}}=\frac{ {\textcolor{green}{\blacksquare}}}{ {\textcolor{blue}{\blacksquare}}}=\frac{ {\textcolor{orange}{\blacksquare}}}{ {\textcolor{green}{\blacksquare}}}=\frac{ {\textcolor{purple}{\blacksquare}}}{ {\textcolor{orange}{\blacksquare}}}.$$

This says that the number of steps from red to blue, from blue to green, from green to orange and from orange to purple is always the same. At this point 20 worlds are left (Figure 7), and the Skeptic has two ways of moving among them:

- **Change the spacing.** From red to blue there may be 1, 2, 3 or 4 steps, so there are 4 possibilities.
- **Rotate the positions.** The numbers in all five blocks move around the circle together. Red may be at any of the marks, so there are 5 possibilities.

<figure>
  <img src="{{ site.baseurl }}/images/posts/galois-theory-quintic/7.png" alt="Figure 7: The 20 worlds that remain for x⁵ = 2" loading="lazy">
  <figcaption>Figure 7: The 20 worlds that remain for x⁵ = 2</figcaption>
</figure>

The friends first add the root of unity $$\zeta$$. It is a fifth root of $$1$$, so this follows the agreement to take one root at a time. Since $$\zeta$$ fixes the size of one step on the dial, the friends can ask which power of $$\zeta$$ is equal to the ratio $$\frac{ {\textcolor{blue}{\blacksquare}}}{ {\textcolor{red}{\blacksquare}}}$$. This settles the spacing, and the 20 worlds become 5. Then they add $$\sqrt[5]{2}$$ and ask which mark the red block is at. This settles the position, and the 5 worlds become 1.

That went smoothly, but Ada is more interested in what the Skeptic lost at each step. At the second step he lost the rotation of all five numbers together. It comes from repeating a single action: turn one step, turn one step again, and after five times everything is back where it was. A group that comes from repeating one action is called a **cyclic group**. This one has 5 permutations and is written $$C_5$$.

At the first step he lost the changes of spacing, and these form a cyclic group too. Replace $$\zeta$$ by $$\zeta^2$$, so that a spacing of 1 step becomes a spacing of 2. If this is repeated, the spacing goes

$$1\to2\to4\to3\to1,$$

and it is back after four times. This is the cyclic group $$C_4$$, with 4 permutations.

The same reasoning works for any other prime in place of 5. Ada draws a conclusion: each time a root is taken, at most one cyclic layer can be removed from the group.

## Building a dial

The Skeptic says that the roots of $$x^5=2$$ are already arranged on a dial, so the friends have only used what was given to them. A general equation has no such pattern. What will they do then?

Ben thinks that if there is no dial, they can build one. His idea is to use the blocks to make an expression $$t$$ whose $$p$$-th power is equal to some number $$a$$ in the bag. Then in every world, the value of $$t$$ is one of the $$p$$-th roots of $$a$$. There are $$p$$ of these, and they are the marks on the dial, while $$t$$ is the hand. Once the friends add $$\sqrt[p]{a}$$ to the bag, they can ask which mark the hand points to.

Cora asks how such an expression could ever be found.

Ben says that they should first decide how the hand ought to move. A dial does not have to separate all the worlds at once. It only has to divide them into $$p$$ equal groups, one for each mark, and tell the friends which group they are in. For example, the 6 worlds of $$x^3-3x+1=0$$ can first be divided into two groups of 3. Worlds in the same group differ by rotations, and worlds in different groups differ by swaps. The 3 worlds inside a group can be left for the next round.

For the Skeptic's permutations, this means that there are two cases. Some permutations lead from a world to another world in the same group. These should not move the hand, and they will be dealt with later. The others lead from one group to another. These should move the hand, and they are the ones to be removed in this round.

Ben builds the expression in two steps to meet these requirements:

**Step one: for the permutations left for later, just add.** Take any expression made from the blocks, apply each of these permutations to it, and add up all the results. Call the sum $$z_1$$. If the Skeptic does one of these permutations now, he only changes the order of the terms in the sum, so $$z_1$$ stays the same, and the hand is the same for all the worlds in a group.

**Step two: for the permutations to be removed now, multiply by roots of unity and then add.** Apply this round's permutation to $$z_1$$ again and again, to get $$z_2,\dots,z_p$$. Put a $$p$$-th root of unity $$\zeta$$ into the bag, and form

$$t=z_1+\zeta z_2+\zeta^2z_3+\cdots+\zeta^{p-1}z_p.$$

Each time the Skeptic does this round's permutation, $$z_1$$ becomes $$z_2$$, $$z_2$$ becomes $$z_3$$, and every term moves along by one place. So $$t$$ gains or loses exactly one factor of $$\zeta$$, which means that the hand turns by one step.

The Skeptic finds something suspicious here. Why should the $$p$$-th power of $$t$$ be in the bag?

Ben answers that whenever the hand turns one step, $$t$$ is multiplied or divided by $$\zeta$$, and since $$\zeta^p=1$$, the value of $$t^p$$ does not change. None of the Skeptic's permutations can change $$t^p$$, so it is the same number in every remaining world. It can be calculated without knowing which world they are in, and so it is already in the bag. This is the number called $$a$$ above.

The method is almost mechanical. The only choice is the expression to start with, and if by bad luck it gives $$t=0$$, they can start again with another one.

## Solving a cubic

The Skeptic asks them to demonstrate this on $$x^3-3x+1=0$$ once more, but this time without cosines, beginning from the coefficients of the equation.

There are 6 worlds at first, and the Skeptic has both rotations and swaps.

**Round one: remove the swaps.** Cora writes down an expression at random, $${\textcolor{red}{\blacksquare}}^2{\textcolor{blue}{\blacksquare}}$$. Ben says that it will do and continues from there. The rotations are left for the next round, so he applies them to this expression and adds the results to get $$z_1$$. Then he swaps red and blue in $$z_1$$ to get $$z_2$$:

$$\begin{aligned}z_1&={\textcolor{red}{\blacksquare}}^2{\textcolor{blue}{\blacksquare}}+{\textcolor{blue}{\blacksquare}}^2{\textcolor{green}{\blacksquare}}+{\textcolor{green}{\blacksquare}}^2{\textcolor{red}{\blacksquare}},\\z_2&={\textcolor{blue}{\blacksquare}}^2{\textcolor{red}{\blacksquare}}+{\textcolor{red}{\blacksquare}}^2{\textcolor{green}{\blacksquare}}+{\textcolor{green}{\blacksquare}}^2{\textcolor{blue}{\blacksquare}}.\end{aligned}$$

Doing the swap twice brings everything back, so this layer is the cyclic group $$C_2$$, and the root of unity to use is $$-1$$, a square root of $$1$$. This gives

$$\begin{aligned}D&=z_1+(-1)\,z_2\\&=({\textcolor{red}{\blacksquare}}-{\textcolor{blue}{\blacksquare}})({\textcolor{blue}{\blacksquare}}-{\textcolor{green}{\blacksquare}})({\textcolor{red}{\blacksquare}}-{\textcolor{green}{\blacksquare}}).\end{aligned}$$

The Skeptic tries swapping red and blue. Then $$z_1$$ and $$z_2$$ change places, $$D$$ becomes $$-D$$, and the hand turns by one step, while $$D^2$$ stays the same. From the relations between roots and coefficients, the friends calculate that $$D^2=81$$, so $$D=\pm9$$. These two numbers are already in the bag, so the friends can ask about them without taking a root. Suppose the Clerk answers that $$D=9$$. Then the Skeptic has lost all the swaps, and 3 worlds are left (Figure 8, left). This is why Ben was able to rule out half of the worlds in the earlier game with rational numbers alone.

**Round two: remove the rotations.** No permutations are left for later, so there is no need to add first. They simply take $$z_1={\textcolor{red}{\blacksquare}}$$, and rotating gives $$z_2={\textcolor{blue}{\blacksquare}}$$ and $$z_3={\textcolor{green}{\blacksquare}}$$. Three rotations bring everything back, so this layer is the cyclic group $$C_3$$, and the root of unity to use is $$\omega$$, a cube root of $$1$$. After adding $$\omega$$ to the bag, they form

$$t={\textcolor{red}{\blacksquare}}+\omega\,{\textcolor{blue}{\blacksquare}}+\omega^2\,{\textcolor{green}{\blacksquare}}.$$

Each rotation turns the hand by one step, and $$t^3$$ does not change. From the relations between roots and coefficients, together with $$D=9$$, they calculate that $$t^3=27\,\omega$$. The friends add its cube root $$3\sqrt[3]{\omega}$$, ask which mark the hand points to, and are left with 1 world (Figure 8, right).

<figure>
  <img src="{{ site.baseurl }}/images/posts/galois-theory-quintic/8.png" alt="Figure 8: Two dials remove two layers of permutations" loading="lazy">
  <figcaption>Figure 8: Two dials remove two layers of permutations</figcaption>
</figure>

Since only one world is left, the number behind each block is determined, and it can be calculated from the numbers in the bag by arithmetic. For example, the root behind the red block is

$$\sqrt[3]{\omega}+\frac1{\sqrt[3]{\omega}}.$$

If we take $$\sqrt[3]{\omega}=\cos40^\circ+i\sin40^\circ$$, this is exactly the number $$2\cos40^\circ$$ that we met before.

The Skeptic checks each step and agrees that it works.

## Every round needs a layer to remove

The friends are now quite confident. Ada summarizes what they did for the cubic as a fixed procedure: find a cyclic layer in the group, build a dial, take one root to remove the layer, and repeat. The bag begins with the coefficients and grows step by step until it contains all the roots. The group begins with all the permutations and shrinks step by step until only "do nothing" is left.

This procedure also works for the general quartic equation. It has 24 worlds at first, and they can be reduced in the order

$$24\to12\to4\to2\to1$$

(Figure 9, top). So there is a formula for the quartic too.

Cora thinks the discussion is over. The way to build a dial is fixed, so for a quintic, they would start from 120 worlds and carry on in the same way. It might take a few more rounds, but in the end, 1 world would be left.

The Skeptic asks a single question. What will they do if, in some round, the group has no cyclic layer that can be removed?

Nobody answers at once. There is a method for building a dial and a method for taking a root, but no one has ever promised that every round has such a layer. Ada thinks it over, and decides that this is the point that matters. An equation has a solution in radicals exactly when cyclic layers can be removed from its group again and again until a single permutation is left. Such a group is called a **solvable group**. So whether an equation can be solved is decided, before any calculation begins, by the permutations that the Skeptic holds.

<figure>
  <img src="{{ site.baseurl }}/images/posts/galois-theory-quintic/9.png" alt="Figure 9: A group that can be taken apart, and one that cannot" loading="lazy">
  <figcaption>Figure 9: A group that can be taken apart, and one that cannot</figcaption>
</figure>

## The Skeptic's quintic

The Skeptic now produces a quintic equation, with its five roots hidden behind red, blue, green, orange and purple blocks. This time he says that he holds all

$$5\times4\times3\times2\times1=120$$

permutations. This group is written $$S_5$$.

Cora says that they should remove the swaps first, as in round one of the cubic. Ben takes the differences between every two of the five roots and multiplies them all together, to get $$D$$. Swapping the numbers in any two blocks turns $$D$$ into $$-D$$, so by taking one square root and adding $$D$$ to the bag, they can remove half of the worlds, and 60 are left. The group is now written $$A_5$$.

Cora begins to look for the second dial. The Skeptic tells her that there is no point in looking. Whatever dial the friends build, they will make no further progress, and he needs only four moves to show it.

Rotating the numbers in three blocks is called a **3-cycle**. We have already met this kind of permutation in the cubic. It does not change $$D$$, so the Skeptic can still use it after $$D$$ has been added. He chooses two 3-cycles:

- **A**: rotate the numbers in red, blue and green.
- **B**: rotate the numbers in green, orange and purple.

Then, starting from any world, he does A, does B, undoes A and undoes B, passing through five worlds (Figure 10).

<figure>
  <img src="{{ site.baseurl }}/images/posts/galois-theory-quintic/10.png" alt="Figure 10: Do A, do B, undo A, undo B" loading="lazy">
  <figcaption>Figure 10: Do A, do B, undo A, undo B</figcaption>
</figure>

He asks the friends to consider how the hand of the dial moves during this process.

First, a given permutation always turns the hand by the same number of steps, whichever world it starts from. Suppose that in two worlds the numbers of steps were different. Then before taking the root, using only the root of unity $$\zeta$$, the friends could ask how many steps the hand turned, and so tell the two worlds apart. But before the root is taken, these worlds cannot be told apart, so this is a contradiction.

Since the number of steps is fixed, doing two permutations one after the other adds their steps, and undoing a permutation subtracts its steps. If A turns the hand by $$m$$ steps and B turns it by $$n$$ steps, then after the four moves the hand has turned by

$$m+n-m-n=0$$

steps, and it is back at its original mark.

Cora says that if you do something and then undo it, of course you end up where you started.

The Skeptic asks her to look again at the first world and the fifth world in Figure 10. The hand is indeed back where it was, but the numbers in the blocks are not. Red and orange have not changed, but the numbers in blue, green and purple have been rotated. So the four moves together are again a 3-cycle, and this 3-cycle does not move the hand at all.

Ada wants to know whether this is only a special case. The Skeptic says that it is not, because every 3-cycle can be obtained from two other 3-cycles by four moves of this kind. A is itself a 3-cycle, so A cannot move the hand either, and the same is true of B. In other words, $$m$$ and $$n$$ above are both $$0$$. And since all 60 worlds can be reached from any one of them by doing 3-cycles repeatedly, all 60 worlds point to the same mark, whatever the dial.

## A few last questions

The friends are not ready to give up.

Cora thinks of the roots of unity. In the game with $$x^5=2$$, before any hand was used, adding the root of unity $$\zeta$$ was enough to rule out some of the worlds. Could roots of unity help here as well?

The Skeptic answers that what roots of unity can distinguish is worlds with different spacings. The same expression is equal to $$\zeta$$ in one world, a spacing of 1 step, and to $$\zeta^2$$ in another, a spacing of 2 steps. If a permutation changes the spacing, it multiplies it by some factor, and like the number of steps of the hand, this factor is the same whichever world we start from. Suppose A multiplies the spacing by $$k$$ and B multiplies it by $$l$$. After the four moves the spacing has been multiplied by

$$k\times l\div k\div l=1,$$

so it has not changed. Roots of unity cannot detect a 3-cycle either.

Cora tries again. If one is not enough, they can use many, because among dozens of roots of unity and radicals, one will surely work.

The Skeptic replies that after each one is added, none of the 60 worlds has been ruled out, and the 3-cycles are still undetectable, so the situation is exactly the same as before. For the next root of unity or radical, the same argument can be repeated word for word. However many are added, there will never be fewer than 60 worlds.

Ada asks about something else. The quartic has 3-cycles too. Why did the same four moves not stop them there?

The Skeptic admits that this method does not work for the quartic. For the four moves to make a 3-cycle, A and B must have exactly one block in common, and this needs at least

$$3+3-1=5$$

blocks. With only four blocks, any two different 3-cycles have at least two blocks in common, and the four moves no longer make a 3-cycle. This is why the difficulty begins at degree five.

## Does the Skeptic really have 120 permutations?

Ben has been going back over the Skeptic's argument, and he has found a gap. The Skeptic said that he had all 120 permutations at the beginning, but he never asked the Clerk to check them. Not every quintic is like that. For $$x^5=2$$, the rational numbers alone were enough to reduce the 120 worlds to 20. If the Skeptic cannot produce an equation of the kind he described, his argument proves nothing.

The Clerk agrees that this is a fair request. The Skeptic must give a specific equation, and prove that the friends cannot detect any of the 120 permutations.

The equation he gives is

$$x^5-x-1=0.$$

It is hard to write its roots down directly, and there seems to be no way of checking 120 permutations. But as the Skeptic said earlier, there is no need to check them one by one. If a few permutations are undetectable, then everything obtained by doing them one after another is undetectable too. He only has to find two suitable ones.

To find them, he uses a method that is common in mathematics. When a question about integers is difficult, choose a prime number and look only at the remainders after dividing by it. Then there are only finitely many numbers to consider. For division by 3, for example, there are only the remainders $$0,1,2$$. In such a small world, many questions become easy. After finding something in the arithmetic of remainders, he tries to carry it back to the original integers.

What carries a permutation back is **Dedekind's theorem**: if the five roots of the equation are still all different after taking remainders, then for each undetectable permutation found in the arithmetic of remainders, the group of the original equation contains a permutation with the same pattern of cycles. For example, if the five roots rotate in turn in the arithmetic of remainders, then the original group also contains a permutation that rotates the five roots in turn.

So the Skeptic's plan is to choose some primes, find a permutation in the arithmetic of remainders for each, carry them back to the original equation, and see whether they generate all 120. There is no special rule for choosing the primes, so he can simply try them in turn until the permutations found are enough. After a few trials, the Skeptic has settled on 2 and 5, which are enough for this equation and make the calculation simplest.

Cora finds this strange. A quintic has five roots, but there are only two remainders after dividing by 2, namely $$0$$ and $$1$$. How can five different roots fit?

The Skeptic says that the roots do not have to be in the bag. In the first game, the bag held only rational numbers, and no rational number has a square equal to $$2$$, but the equation still had the root $$\sqrt2$$. It is a new number, introduced from outside the rationals. We declare that its square is $$2$$, and then let it join the rational numbers in arithmetic.

The same can be done with remainders. Substituting $$0$$ and $$1$$ into $$x^5-x-1$$ gives the remainder $$1$$ in both cases, not $$0$$, so neither of the two numbers in the bag is a root. We therefore introduce new numbers from outside, declare that they satisfy $$x^5-x-1=0$$, and let them join $$0$$ and $$1$$ in arithmetic. The rules for remainders still hold. For example, $$1+1=2$$ leaves remainder $$0$$ when divided by 2, so $$1+1$$ is still equal to $$0$$.

There are exactly five roots introduced in this way. They are all different, and none of them is $$0$$ or $$1$$, while the friends' bag still holds only $$0$$ and $$1$$ (Figure 11). The Skeptic will explain shortly what the five roots are.

<figure>
  <img src="{{ site.baseurl }}/images/posts/galois-theory-quintic/11.png" alt="Figure 11: Roots may lie outside the bag" loading="lazy">
  <figcaption>Figure 11: Roots may lie outside the bag</figcaption>
</figure>

With that question answered, the Skeptic begins to look for permutations. His method is this: when only remainders after dividing by a prime $$p$$ are kept, replace each root by its $$p$$-th power. In the arithmetic of remainders, this does not change the answer to any question, so the friends cannot detect it. The reason is given in the appendix.

**Keeping only remainders after dividing by 5.** Let $$r$$ be a root. The equation says that $$r^5=r+1$$, so each replacement increases the root by $$1$$. After five replacements it becomes $$r+5$$, and since the remainder of $$5$$ is $$0$$, this is $$r$$ again. So this permutation rotates the five roots in turn (Figure 12, left).

**Keeping only remainders after dividing by 2.** In this case the polynomial factors as

$$(x^2+x+1)(x^3+x^2+1).$$

When each root is replaced by its square, the two roots $$s$$ and $$s+1$$ of the first factor change places, and the three roots $$t$$, $$t^2$$, $$t^4$$ of the second factor rotate in turn (Figure 12, right). These two things happen at the same time. Together, they make one permutation, and it is not possible to do only half of it.

<figure>
  <img src="{{ site.baseurl }}/images/posts/galois-theory-quintic/12.png" alt="Figure 12: Two permutations found in the arithmetic of remainders" loading="lazy">
  <figcaption>Figure 12: Two permutations found in the arithmetic of remainders</figcaption>
</figure>

In both cases the five roots are all different after taking remainders. So by Dedekind's theorem, the group of the original equation contains two such permutations: one that rotates the five roots in turn, and one that swaps two roots while rotating the other three.

Ben points out that this is still only two, a long way from 120. The Skeptic builds the rest step by step (Figure 13).

First he does the second permutation three times. The three roots have rotated three times and are back where they were, while swapping two roots three times is the same as swapping them once. This gives a permutation that swaps only two roots. Next, he arranges the five roots in a circle so that these two are neighbors. With the help of the rotation of all five, he can swap any two neighbors. Finally, by swapping neighbors again and again, he can reach any order at all.

<figure>
  <img src="{{ site.baseurl }}/images/posts/galois-theory-quintic/13.png" alt="Figure 13: Two permutations generate all 120" loading="lazy">
  <figcaption>Figure 13: Two permutations generate all 120</figcaption>
</figure>

So the group of this equation really is $$S_5$$, and the Skeptic really has 120 permutations. For this equation, the number $$D^2$$ from before is $$2869$$. When the friends add $$\sqrt{2869}$$ to the bag, the 120 worlds become 60, and after that no further root makes any difference.

The Clerk goes through the argument by the rules and finds nothing wrong. The friends cannot recognize the roots of this equation, so it has no solution in radicals, and the claim is false.

Cora would still like to know whether this means that the equation has no roots at all. The Skeptic says that it has five. One of them is a real number, approximately $$1.1673$$, and it can be calculated to as many digits as anyone wants. It just cannot be written down with arithmetic and radicals.

## A quintic that can be solved

The claim has failed, but Ada feels that one question is still open. Some quintics have no solution in radicals, and others do, such as $$x^5=2$$. Given an arbitrary equation, how can we know which kind it is?

The Skeptic writes down another one:

$$x^5+15x+12=0.$$

Cora takes one look and says that it is just like $$x^5-x-1=0$$. It has only a fifth-power term, a linear term and a constant, so surely it cannot be solved either.

Ada thinks they should look at its group, not at its appearance. This time, they decide to work together: the Skeptic will find permutations that are in the group, and the friends will find permutations that are not.

The Skeptic uses the arithmetic of remainders again. With remainders after dividing by 19, the polynomial cannot be factored, so the group contains a permutation that rotates the five roots in turn. With remainders after dividing by 7, it factors as

$$(x-1)(x^4+x^3+x^2+x+2),$$

where the second factor cannot be factored further, so the group also contains a permutation that fixes one root and rotates the other four. The first of these permutations has to be done 5 times to return to the start, and the second one 4 times. It follows that the number of permutations in the group is a multiple of both 5 and 4, so it is at least 20.

Ben has to find a question that exposes as many permutations as possible. After a long calculation he asks:

$$\begin{aligned}(&{\textcolor{red}{\blacksquare}}{\textcolor{blue}{\blacksquare}}+{\textcolor{blue}{\blacksquare}}{\textcolor{green}{\blacksquare}}+{\textcolor{green}{\blacksquare}}{\textcolor{orange}{\blacksquare}}\\&+{\textcolor{orange}{\blacksquare}}{\textcolor{purple}{\blacksquare}}+{\textcolor{purple}{\blacksquare}}{\textcolor{red}{\blacksquare}})^2=45\ ?\end{aligned}$$

Cora asks where the 45 comes from. Ben explains that when the five roots are placed in the blocks in different orders, the square on the left has only 6 possible values, and all of them can be calculated from the coefficients of the equation. Five of them are not rational, so they are not in the bag. Only 45 is rational and can be used in a question. The equation is true in exactly 20 of the 120 worlds. If the Clerk says that it is false, they can change the order of the colors and ask again, and some order will make it true.

So with rational numbers alone, at most 20 worlds are left. The Skeptic says that there are at least 20, and the friends say that there are at most 20. Together this means that the group has exactly 20 permutations.

The next question is whether this group can be taken apart. Ben's expression arranges the five blocks in a circle, in the order red, blue, green, orange, purple, multiplies the numbers in neighboring blocks, and adds the products. Start from a world in which the equation is true, and label the numbers in the five blocks 1, 2, 3, 4, 5. The Skeptic has two kinds of permutation that do not affect the equation (Figure 14):

- **Rotate.** All five numbers move one step around the circle. Neighbors are still neighbors, so the expression does not change. There are 5 such positions.
- **Change the spacing.** Go around the circle taking every second number, and place them in neighboring blocks, so that the order 1, 2, 3, 4, 5 becomes 1, 3, 5, 2, 4. The five products in the expression are now the products of the five pairs that were not neighbors before. By the relations between roots and coefficients, all ten products add up to $$0$$, so the expression only changes sign, and its square is still 45. There are 4 such spacings.

<figure>
  <img src="{{ site.baseurl }}/images/posts/galois-theory-quintic/14.png" alt="Figure 14: Two kinds of permutation that do not affect the equation" loading="lazy">
  <figcaption>Figure 14: Two kinds of permutation that do not affect the equation</figcaption>
</figure>

Together they give exactly $$4\times5=20$$ worlds. Ada recognizes the situation from the game with $$x^5=2$$. Here too, the layer of spacings $$C_4$$ can be removed first, and then the layer of positions $$C_5$$, in the order

$$20\to5\to1.$$

So this quintic does have a solution in radicals.

Cora wants to see the root with her own eyes. Ben says that the method is the same as for the cubic, building one dial after another.

He first adds a fifth root of unity $$\zeta$$, in order to remove the spacings. From $$\zeta$$ he can calculate $$\sqrt5$$, so the friends can ask whether the expression whose square is 45 is $$3\sqrt5$$ or $$-3\sqrt5$$, and the 20 worlds become 10. Then he takes a square root, adding $$\sqrt{10}$$, and 5 are left. Last, he takes a fifth root to remove the positions, and only 1 world remains. He writes out the result. One root of the equation is

$$\begin{aligned}\frac15\Big(&\sqrt[5]{25\,(-75+21\sqrt{10})}\\+{}&\sqrt[5]{25\,(-75-21\sqrt{10})}\\+{}&\sqrt[5]{25\,(225+72\sqrt{10})}\\+{}&\sqrt[5]{25\,(225-72\sqrt{10})}\Big),\end{aligned}$$

which is approximately $$-0.7807$$. The calculation is given in the notes at the end.

The Clerk substitutes it into the equation, and it checks.

## Closing

The two quintics look almost the same, but one of them has a solution in radicals and the other does not. Nothing in their appearance shows the difference, but their groups explain it clearly.

Ada organizes the whole process into a general method, which can be used to decide the question for any equation with rational coefficients.

**First, find the group of the equation.** Choose some primes, factor the equation in the arithmetic of remainders, and carry the results back with Dedekind's theorem. This shows which permutations the group must contain. Then look for equations that distinguish between worlds. This shows which permutations the group cannot contain. The two together determine the group.

**Second, see whether the group can be taken apart.** Remove cyclic layers one after another. If a single permutation is left in the end, the equation has a solution in radicals. If at some point there is no layer that can be removed, it does not.

**Third, write the solution.** For each cyclic layer that is removed, build a dial and take one root. Add these radicals to the bag one by one, and the roots of the equation can be written in terms of them.

In principle, all three steps can be carried out mechanically. Anybody who follows the fixed instructions will always get a result, and no inspiration is needed. So Galois theory does more than explain why there is no formula for the general quintic. For each particular equation, it also says whether there is a solution in radicals, and if there is, how to write it down.

The original claim turned out to be false, but the friends ended up with more than they had asked for. They had only hoped to show that every equation can be solved. Now they know which ones can be solved, which cannot, and why.

## Notes

For some of the statements above, only the reason has been given and not a strict proof. Full proofs can be found in textbooks on abstract algebra that cover Galois theory.

- Abel was the first to prove that the general equation of degree five or higher has no solution in radicals. Galois explained the reason, and gave a method that applies to each individual equation.
- The degrees of field extensions in this article are all taken over the rational numbers. The product of the degree and the number of remaining worlds is constant only if the added numbers can all be calculated from the roots of the equation. If other numbers are added, such as $$\omega$$ when solving the cubic, the degree increases but the number of worlds does not necessarily fall. The degrees in Figure 9 do not count such roots of unity.
- If a number calculated from the roots is the same in all the remaining worlds, then it is already in the field.
- If the added radical has nothing to do with the roots of the equation, such as $$\sqrt7$$ in the game with $$x^4-4=0$$, it gives the friends no help. Once the necessary roots of unity have been added, if a radical of prime degree rules out any worlds at all, then it can be made from the blocks and the numbers in the bag. In other words, it must come from a dial. In that case the number of worlds becomes exactly $$\frac1p$$ of what it was.
- The numbers in the section on the cubic can all be calculated from the relations between roots and coefficients: $$D^2=-4\times(-3)^3-27\times1^2=81$$, $$t^3=\frac{-27+3\sqrt3\,i\,D}{2}=27\,\omega$$, and $${\textcolor{red}{\blacksquare}}+\omega^2\,{\textcolor{blue}{\blacksquare}}+\omega\,{\textcolor{green}{\blacksquare}}=\frac9t$$. Adding this last equation to $$t$$ and to the sum of the three blocks, which is $$0$$, gives $$3\,{\textcolor{red}{\blacksquare}}=t+\frac9t$$.
- Repeated 3-cycles give exactly the 60 permutations of $$A_5$$. The group $$A_5$$ cannot be divided into smaller layers. Such a group is called a simple group.
- It is always possible to arrange the circle so that the two roots are neighbors. If there is one position between them, arrange the five roots by turning two steps at a time instead. Since 5 is prime, this still passes through all five roots.

### Two permutations in the arithmetic of remainders

The article says that the friends cannot detect it when each root is replaced by its $$p$$-th power. Here is the reason, again using $$x^5-x-1=0$$ as the example.

**Keeping only remainders after dividing by 5.** The bag now holds only the five numbers $$0,1,2,3,4$$, and every multiple of 5 is equal to $$0$$. When $$(a+b)^5$$ is expanded, the coefficients of the middle terms are all multiples of 5, so these terms disappear, and what is left is

$$(a+b)^5=a^5+b^5,\qquad (ab)^5=a^5b^5.$$

Now replace each root by its fifth power. Suppose the friends have written a true equation using the blocks. If both sides are raised to the fifth power, it is still true. By the two identities above, the fifth power can be distributed over every number in it, and the numbers in the bag do not change when raised to the fifth power. For example, $$2^5=32$$, which has remainder $$2$$. So the result is the original equation with each root replaced by its fifth power, and the friends cannot notice any difference.

Substituting $$0,1,2,3,4$$ into the equation shows that none of them is a root, so the roots are again new numbers from outside the bag. Let $$r$$ be one of them. From $$r^5=r+1$$ we see that each replacement increases the root by $$1$$. After five replacements it becomes $$r+5$$, which is $$r$$ itself. So this permutation rotates the five roots in turn (Figure 12, left).

**Keeping only remainders after dividing by 2.** Now the bag holds only $$0$$ and $$1$$, and their squares are the same as themselves. For the same reason as before, the friends cannot detect it when each root is replaced by its square. In this arithmetic the polynomial factors as

$$(x^2+x+1)(x^3+x^2+1),$$

and neither factor can be factored further. There is a basic theorem in the arithmetic of remainders: when only remainders after dividing by a prime $$p$$ are kept, and a factor cannot be factored further, replacing each root by its $$p$$-th power arranges the roots of that factor in a single circle and rotates them in turn. So the two roots of the first factor change places, and the three roots of the second factor rotate (Figure 12, right).

This can also be calculated directly. Let $$s$$ be a root of the first factor, so $$s^2+s+1=0$$. In this arithmetic $$1+1=0$$, and adding a number is the same as subtracting it, so $$s^2=s+1$$, and $$s$$ is replaced by $$s+1$$. Replacing once more gives

$$(s+1)^2=s^2+2s+1=s^2+1=s,$$

which is $$s$$ again. In the same way, if $$t$$ is a root of the second factor, it is replaced by $$t^2$$ and then by $$t^4$$, and after one more step it is $$t$$ again. This gives all five roots $$s$$, $$s+1$$, $$t$$, $$t^2$$, $$t^4$$, and they are all different.

### The calculation for $$x^5+15x+12=0$$

First add a fifth root of unity $$\zeta=\cos72^\circ+i\sin72^\circ$$ to the bag. Starting from the red block, go around the circle, multiply by successive powers of $$\zeta$$, and add. This gives $$t_1$$, a dial with 5 marks. Replacing $$\zeta$$ by $$\zeta^2$$, $$\zeta^3$$ and $$\zeta^4$$, and simplifying the exponents with $$\zeta^5=1$$, gives three more dials:

$$\begin{aligned}t_1&={\textcolor{red}{\blacksquare}}+\zeta\,{\textcolor{blue}{\blacksquare}}+\zeta^2\,{\textcolor{green}{\blacksquare}}+\zeta^3\,{\textcolor{orange}{\blacksquare}}+\zeta^4\,{\textcolor{purple}{\blacksquare}}\\t_2&={\textcolor{red}{\blacksquare}}+\zeta^2\,{\textcolor{blue}{\blacksquare}}+\zeta^4\,{\textcolor{green}{\blacksquare}}+\zeta\,{\textcolor{orange}{\blacksquare}}+\zeta^3\,{\textcolor{purple}{\blacksquare}}\\t_3&={\textcolor{red}{\blacksquare}}+\zeta^3\,{\textcolor{blue}{\blacksquare}}+\zeta\,{\textcolor{green}{\blacksquare}}+\zeta^4\,{\textcolor{orange}{\blacksquare}}+\zeta^2\,{\textcolor{purple}{\blacksquare}}\\t_4&={\textcolor{red}{\blacksquare}}+\zeta^4\,{\textcolor{blue}{\blacksquare}}+\zeta^3\,{\textcolor{green}{\blacksquare}}+\zeta^2\,{\textcolor{orange}{\blacksquare}}+\zeta\,{\textcolor{purple}{\blacksquare}}\end{aligned}$$

When the Skeptic rotates, each $$t$$ moves on its own dial, and its fifth power does not change. When he changes the spacing, $$t_1$$ is replaced by one of the other three. For example, when the order 1, 2, 3, 4, 5 becomes 1, 3, 5, 2, 4, $$t_1$$ is replaced by $$t_3$$, and the fifth power changes with it. So the 4 spacings correspond exactly to the 4 values $$t_1^5$$, $$t_2^5$$, $$t_3^5$$, $$t_4^5$$.

Divide these into two pairs. Using the relations between roots and coefficients and the equation above, calculate the sum and product of each pair, and solve two quadratic equations. The 4 values turn out to be

$$\begin{aligned}&25\,(-75\pm21\sqrt{10}),\\&25\,(225\pm72\sqrt{10}).\end{aligned}$$

It takes two steps to find out which of them is $$t_1^5$$. The bag already contains $$\zeta$$, from which we can calculate

$$\sqrt5=\zeta-\zeta^2-\zeta^3+\zeta^4.$$

So the friends can ask whether the expression whose square is 45 is $$3\sqrt5$$ or $$-3\sqrt5$$. This tells them which pair contains $$t_1^5$$, and the 20 worlds become 10. Then they take a square root and add $$\sqrt{10}$$ to the bag, which tells them which member of the pair it is, and the 10 worlds become 5.

Now $$t_1^5$$ is a known number, and its five fifth roots are the marks on the dial. They take a fifth root, add it to the bag, and find out which mark the hand points to. The 5 worlds become 1.

Finally, calculate the number in the red block. By the relations between roots and coefficients, the sum of the five roots is $$0$$:

$${\textcolor{red}{\blacksquare}}+{\textcolor{blue}{\blacksquare}}+{\textcolor{green}{\blacksquare}}+{\textcolor{orange}{\blacksquare}}+{\textcolor{purple}{\blacksquare}}=0.$$

Add this to the four equations above. The coefficient of the red block is always $$1$$, so there are 5 red blocks in total. The coefficients of the blue block add up to $$\zeta+\zeta^2+\zeta^3+\zeta^4+1$$, the sum of all five fifth roots of unity. They are evenly spaced on a circle, so their sum is $$0$$, and the blue block cancels. The coefficients of the other colors are the same five numbers in a different order, so they cancel too. This gives

$${\textcolor{red}{\blacksquare}}=\frac{t_1+t_2+t_3+t_4}{5}.$$

Each $$t$$ is a fifth root of one of the 4 values above. Taking the real fifth root in every case gives the root in the article.
