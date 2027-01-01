---
layout: post
title: "Ideals and Unique Factorization"
subtitle: "How do you work with a factor that is not there?"
description: "Why some numbers can be broken into primes in two different ways, and how ideals, which describe a factor by its multiples, make the factorization unique again."
date: 2026-12-31 09:00:00 -0800
tags: [algebra]
featured: true
---
Ben has bought a house. Behind it is a small square yard that he wants to pave, and he needs 3 by 3 bricks for it. But the shop in town only sells square slabs, the size of 1 by 1 brick, 2 by 2, 3 by 3 and so on, and the 3 by 3 slab is sold out. So Ben takes one slab of 2 by 2 and five of 1 by 1, which together are just enough.

On the way home, he decides that this cannot have been luck. There must be larger yards, too, that can be paved with one slab and five others of equal size, with nothing missing and nothing left over. The slabs would not have to fit into the yard as they are, because he can cut them into 1 by 1 bricks himself. When Ada, Cleo and the Skeptic come over to help him with the yard, he asks them which yards these are.

<!--more-->

## Which yards work?

Ben counts the small bricks that he gets by cutting. If the single slab is $$x$$ bricks wide, each of the five equal ones $$y$$ bricks, and the yard $$z$$ bricks, then

$$x^2+5y^2=z^2.$$

For his own yard, this is $$2^2+5\cdot1^2=3^2$$. He could double all three numbers, or triple them, but that would only be the same solution with larger bricks. What they are looking for are numbers with no common factor.

They start by trying. Ben finds that a slab of 2 by 2 and five slabs of 3 by 3 can be cut into $$4+45=49$$ bricks, enough for a yard of 7 by 7. Ada finds one slab of 1 by 1 and five of 4 by 4, which make $$1+80=81$$ bricks, for a yard of 9 by 9 (Figure 1). After that, each new solution takes longer to find than the last.

<figure>
  <img src="{{ site.baseurl }}/images/posts/unique-factorization/1.png" alt="Figure 1: The slabs for Ben's own yard, and the two solutions that they have found by trying" loading="lazy">
  <figcaption>Figure 1: The slabs for Ben's own yard, and the two solutions that they have found by trying</figcaption>
</figure>

Ben does not like this. He is sure that all the solutions are already there, but however long they go on, they will only ever have some of them. He wants a method that gives all of them.

## How can a sum become a product?

Cleo thinks that the addition is in the way. The right side is a product, $$z\cdot z$$. If the left side were a product too, they could compare the factors, and for that she knows a rule: if two whole numbers have no common factor and their product is a square, then each of them is a square. For example, $$4\cdot9=36=6^2$$, and both $$4$$ and $$9$$ are squares.

Ben asks why this is always so. In a square, says Cleo, every prime number appears an even number of times. Take $$36$$, which is $$2\cdot2\cdot3\cdot3$$. Since the two factors have nothing in common, both $$2$$s must be in the same one, and so must both $$3$$s. Each factor therefore also contains every prime an even number of times, and that makes it a square.

So she wants to write $$x^2+5y^2$$ as a product. With a minus sign, this would be easy, because

$$x^2-w^2=(x+w)(x-w).$$

But there is a plus sign, and with whole numbers alone, she is stuck. She would need a $$w$$ with $$w^2=-5y^2$$. There are imaginary numbers, though, and she can calculate with $$\sqrt{-5}$$ as with any other number, as long as she writes $$-5$$ whenever it is multiplied by itself. Then $$w$$ is $$y\sqrt{-5}$$, and the sum becomes a product:

$$x^2+5y^2=(x+y\sqrt{-5})(x-y\sqrt{-5}).$$

"You have explained your rule with the primes of whole numbers," says the Skeptic. "Now you are using it for numbers that are not whole. Who has checked that it is still true?"

"It is only one more number," says Ben. "Why should it change anything?" And Cleo is already writing down the next line.

## What does the formula give?

If $$x$$ and $$y$$ have nothing in common, then neither do the two factors on the left side. Their product is $$z^2$$, so by Cleo's rule, each of them is a square. In other words, there are whole numbers $$a$$ and $$b$$ with

$$x+y\sqrt{-5}=(a+b\sqrt{-5})^2=(a^2-5b^2)+2ab\sqrt{-5}.$$

This gives her a formula:

$$x=a^2-5b^2,\qquad y=2ab,\qquad z=a^2+5b^2.$$

If $$x$$ or $$y$$ comes out negative, they can drop the sign, because a slab has no negative size.

They try it with $$a=2$$ and $$b=1$$ and get 1, 4 and 9, the solution that Ada found by hand.

Ben is pleased. With $$a=4$$ and $$b=1$$, he gets 11, 8 and 21, and with $$a=3$$ and $$b=2$$, he gets 11, 12 and 29. He can have as many solutions as he wants. But when he looks for his own yard, it is not there. In the formula, $$y$$ is $$2ab$$, which is always even, while for the five slabs of 1 by 1 that he bought, $$y$$ is $$1$$. The yard of 7 by 7 is missing too, because there, $$y$$ is $$3$$.

He goes back to the smallest numbers. With $$a=1$$ and $$b=1$$, the formula gives 4, 2 and 6, and this is his yard, only twice as large (Figure 2). With $$a=3$$ and $$b=1$$, it gives 4, 6 and 14, which is twice the yard of 7 by 7. So the missing solutions are in the formula after all, but with a 2 that should not be there.

<figure>
  <img src="{{ site.baseurl }}/images/posts/unique-factorization/2.png" alt="Figure 2: Ben's yard, and the solution 4, 2, 6 from the formula. It is the same yard with bricks that are half as wide" loading="lazy">
  <figcaption>Figure 2: Ben's yard, and the solution 4, 2, 6 from the formula. It is the same yard with bricks that are half as wide</figcaption>
</figure>

## Is the rule still true?

They look for a mistake in Cleo's calculation and do not find one. So she goes through it again, this time with the numbers of Ben's yard:

$$(2+\sqrt{-5})(2-\sqrt{-5})=9=3\cdot3.$$

The two factors have nothing in common, and their product is a square. By the rule, $$2+\sqrt{-5}$$ should be the square of some number.

Ada wants to see where this number could be. In the complex plane, the numbers $$a+b\sqrt{-5}$$ are the corners of a grid of rectangles, each 1 wide and $$\sqrt5$$ high, and the square of the distance from $$0$$ to such a corner is $$a^2+5b^2$$. So $$2+\sqrt{-5}$$ is at the distance 3. Multiplying by a complex number turns the plane around $$0$$ and enlarges it, which means that distances are multiplied. The number that they are looking for would therefore be at the distance $$\sqrt3$$.

She draws a circle with this radius, and there is no corner on it (Figure 3). In the row of $$0$$, the distances are 1, 2, 3 and so on, and the next row already begins at $$\sqrt5$$. So $$2+\sqrt{-5}$$ is not a square, and the rule is wrong here.

<figure>
  <img src="{{ site.baseurl }}/images/posts/unique-factorization/3.png" alt="Figure 3: All corners with the distance 3 from 0, and the circle where the square root of 2+√−5 would have to be" loading="lazy">
  <figcaption>Figure 3: All corners with the distance 3 from 0, and the circle where the square root of \(2+\sqrt{-5}\) would have to be</figcaption>
</figure>

Cleo wants to know where her explanation fails. She said that a square can be taken apart into primes, and that each of them appears an even number of times. So she tries to take $$3$$ apart.

With whole numbers, this is easy to check. The factors of a number are never larger than the number itself, so there are only a few to try. On the grid, the distance from $$0$$ can play the same role, because distances are multiplied too. Cleo takes its square, $$a^2+5b^2$$, which is always a whole number. It is called the **norm** of $$a+b\sqrt{-5}$$. Whenever a number on the grid is a product, its norm is the product of two other norms, and these are whole numbers, which she knows how to take apart.

The norm of $$3$$ is 9, and this is either $$1\cdot9$$ or $$3\cdot3$$. The norm 1 is of no use, because only $$1$$ and $$-1$$ have it. So $$3$$ would have to be a product of two numbers with the norm 3. But they would be at the distance $$\sqrt3$$ from $$0$$, and Ada's circle has shown that there are none. The norms of $$2+\sqrt{-5}$$ and $$2-\sqrt{-5}$$ are 9 as well, so the same is true for them. None of the three can be taken apart any further, and this means that $$9$$ has been taken apart completely in two different ways, as $$3\cdot3$$ and as $$(2+\sqrt{-5})(2-\sqrt{-5})$$.

With whole numbers, this never happens. $$36$$ can be written as $$4\cdot9$$ or as $$6\cdot6$$, but in the end, it is $$2\cdot2\cdot3\cdot3$$ both times. Cleo sees that she has relied on this without saying so. If a number can be taken apart in two different ways, it makes no sense to count how often a prime appears in it.

Ada says that the Skeptic told them this at the beginning.

"I only asked," says the Skeptic. "Now you know that the answer is no."

## What if the factors are only hidden?

For the Skeptic, this is the end of the method. The rule is false for these numbers, he says, and they should look for another one.

Ben does not want to give it up. None of the solutions from the formula is wrong, and even the missing ones are in it, only twice as large as they should be. There has to be a reason for this, he says.

Ada reminds them of the last time they were stuck. They could not take $$x^2+5y^2$$ apart, and they did not give up then either. They allowed a number that they did not have before, and it let them go on. Now it is $$3$$ that they cannot take apart, and perhaps they can do the same thing once more.

So they suppose that the rule is still true, and that $$3$$ and $$2+\sqrt{-5}$$ have simply not been taken apart completely. It is as if somebody knew $$4\cdot9$$ and $$6\cdot6$$, but had never seen a $$2$$ or a $$3$$. There must then be smaller factors, which are not on the grid. They call them **ideal numbers**.

Cleo does not know what these numbers are, but she can assume for now that they exist, and work out how they would have to behave. She starts with her rule. The product of $$2+\sqrt{-5}$$ and $$2-\sqrt{-5}$$ is the square $$3\cdot3$$, and they have no common factor, so each of them has to be a square. She calls the two ideal numbers $$q$$ and $$q'$$:

$$\begin{aligned}2+\sqrt{-5}&=q\cdot q,\\2-\sqrt{-5}&=q'\cdot q'.\end{aligned}$$

Then $$9$$ is $$q\cdot q\cdot q'\cdot q'$$. But $$9$$ is also $$3\cdot3$$, and both $$3$$s are the same. So each of them gets one $$q$$ and one $$q'$$ (Figure 4):

$$3=q\cdot q'.$$

<figure>
  <img src="{{ site.baseurl }}/images/posts/unique-factorization/4.png" alt="Figure 4: The four ideal factors of 9. The columns are 2+√−5 and 2−√−5, and the rows are 3 and 3" loading="lazy">
  <figcaption>Figure 4: The four ideal factors of 9. The columns are \(2+\sqrt{-5}\) and \(2-\sqrt{-5}\), and the rows are 3 and 3</figcaption>
</figure>

Now there is only one way to take $$9$$ apart. $$3\cdot3$$ and $$(2+\sqrt{-5})(2-\sqrt{-5})$$ are made of the same four factors, only in a different order. This also explains why her formula could not find Ben's yard. $$2+\sqrt{-5}$$ is a square, but not of a number on the grid. Its norm is 9, so $$q$$ would have the norm 3, and there is no such number there.

## What is a factor?

Now Cleo wants to know what these numbers are. She has assumed that $$q$$ exists, and she has calculated with it, but all she knows about it is that $$q\cdot q$$ is $$2+\sqrt{-5}$$.

"And you only found it because you were lucky," says the Skeptic. "You had $$9$$, with $$3\cdot3$$ on one side and two other factors on the other side. If I give you some other numbers, how do you find the hidden factors? How do you know that there are any?"

Nobody can show her $$q$$, because it is not on the grid. Ada thinks that this is not necessary. When Cleo needed $$\sqrt{-5}$$, they could not show it to anybody either. All they knew was that it gives $$-5$$ when it is multiplied by itself, and that the usual rules for adding and multiplying should still hold. To know what a number is, she says, they should not look at the number itself, but at its relations to the other numbers. If these relations say which number is meant, and if they do not contradict each other, then they can work with it like any other number, whether or not they can write it down. For $$\sqrt{-5}$$, the grid shows that everything fits together. For $$q$$, they still have to find out what its relations are.

Ben says that a factor is related to other numbers by being contained in them. $$3$$ is contained in $$12$$, because $$12$$ is $$3\cdot4$$, and it is not contained in $$10$$.

That is already enough to know it, says Ada. Suppose that somebody does not tell them his number, but only in which numbers it is contained. If these are $$0$$, $$3$$, $$6$$, $$9$$ and so on, together with the negative ones, then they know that his number is $$3$$, apart from the sign. These are the multiples of $$3$$, so the set of its multiples says everything there is to know about a factor.

"Then I can begin," says Cleo. "I do not have $$q$$, but I can mark its multiples."

Some of them they know already. $$q$$ is contained in $$3$$ and in $$2+\sqrt{-5}$$, so both of these are multiples of $$q$$. They also know two things that are true for the multiples of any number. The sum of two multiples is a multiple again, and so is the product of a multiple and any other number. So Cleo marks all the multiples of $$3$$ on the grid, and all the multiples of $$2+\sqrt{-5}$$, and then she adds them in all possible ways (Figure 5).

<figure>
  <img src="{{ site.baseurl }}/images/posts/unique-factorization/5.png" alt="Figure 5: The multiples of 3, the multiples of 2+√−5, and all their sums" loading="lazy">
  <figcaption>Figure 5: The multiples of 3, the multiples of \(2+\sqrt{-5}\), and all their sums</figcaption>
</figure>

All of these sums must be multiples of $$q$$. They are the corners for which $$a+b$$ can be divided by 3.

The Skeptic asks how they know that these are all the multiples of $$q$$. They started with only two of them, and there may be others that cannot be reached in this way.

Cleo tries to add one more. If $$a+b$$ cannot be divided by 3, she can always get from the new corner to $$1$$ or to $$-1$$ by adding corners that are already marked. But if $$1$$ were a multiple of $$q$$, then every number would be one, and $$q$$ would not tell them anything. So there are no others.

The picture also shows why they have never seen $$q$$. The multiples of a number are the whole grid, turned and enlarged, so they always form rectangles. But these form a slanted figure, and so they cannot be the multiples of any number on the grid.

They decide that this set is $$q$$, and from now on, they write it as $$Q$$. This is something that Cleo can show to everybody, because all the numbers in it are on the grid. Every set of numbers of the grid with the two properties is called an **ideal**. The sum of two numbers in it must be in it too, and so must the product of a number in it and any number of the grid. Every number $$x$$ has its own ideal, the set of its multiples, which is written $$(x)$$. But there are also ideals like $$Q$$, which do not come from a number on the grid.

The Skeptic reminds them of his question. They have made $$Q$$ from the numbers $$3$$ and $$2+\sqrt{-5}$$:

$$Q=\{\,3u+(2+\sqrt{-5})\,v\;\mid\;u\text{ and }v\text{ are numbers on the grid}\,\}.$$

But these two numbers come from $$9$$ again. What if he gives them others?

She has not used the $$9$$, says Cleo. She has only taken two ideals, $$(3)$$ and $$(2+\sqrt{-5})$$, and added every number of the first one to every number of the second one. This works with any two ideals $$I$$ and $$J$$, and the result is an ideal again, which is written $$I+J$$. It stands for the factor that the two have in common. With whole numbers, for example, $$(4)+(6)$$ is $$(2)$$, and $$2$$ is the greatest common factor of $$4$$ and $$6$$. In the same way, $$Q$$ is $$(3)+(2+\sqrt{-5})$$, the common factor of $$3$$ and $$2+\sqrt{-5}$$, even though it is not a number. And if two ideals have no factor in common, they will see this too, because then the sums are all the numbers of the grid.

## Is there only one way now?

They have supposed that $$q\cdot q$$ is $$2+\sqrt{-5}$$, and Cleo wants to check this. But what she has now is $$Q$$, which is a set, and the Skeptic asks her how she is going to multiply two sets.

It has to agree with what they already know, says Ada. $$2$$ times $$3$$ is $$6$$, so the multiples of $$2$$ times the multiples of $$3$$ should be the multiples of $$6$$. This works if they multiply every number of the first set by every number of the second one, and then take all the sums of the results.

So Cleo has to show that $$Q\cdot Q$$ is $$(2+\sqrt{-5})$$. Since $$Q$$ is $$(3)+(2+\sqrt{-5})$$, she can expand the product like ordinary brackets:

$$Q\cdot Q=(3\cdot3)+\big(3\cdot(2+\sqrt{-5})\big)+\big((2+\sqrt{-5})^2\big).$$

All three parts have the factor $$2+\sqrt{-5}$$, even the first one, because $$9$$ is also the product of $$2+\sqrt{-5}$$ and $$2-\sqrt{-5}$$. So she takes it out:

$$Q\cdot Q=(2+\sqrt{-5})\cdot\big[(2-\sqrt{-5})+(3)+(2+\sqrt{-5})\big].$$

The three ideals that are left in the brackets have no common factor. If she takes $$2-\sqrt{-5}$$ from the first one, $$2+\sqrt{-5}$$ from the last one and $$-3$$ from the one in the middle, their sum is $$1$$. So the brackets contain $$1$$, and with it all the numbers of the grid. This is the ideal $$(1)$$, and to multiply by it changes nothing. What remains is

$$Q\cdot Q=(2+\sqrt{-5}).$$

The slanted figure has become a rectangle again (Figure 6).

<figure>
  <img src="{{ site.baseurl }}/images/posts/unique-factorization/6.png" alt="Figure 6: The grid, the ideal Q, and the product of Q with itself, which has the shape of the grid again" loading="lazy">
  <figcaption>Figure 6: The grid, the ideal Q, and the product of Q with itself, which has the shape of the grid again</figcaption>
</figure>

"This was one example," says the Skeptic. "You have supposed that there is only one way to take a number apart. It was false for the numbers on the grid. Why should it be true for ideals?"

Ada asks back why it is true for whole numbers.

Because a prime number cannot get lost, says Ben. If it is a factor of a product, it is a factor of one of the two numbers. However somebody writes $$36$$ as a product, the $$2$$s and the $$3$$s must be in there somewhere.

Cleo sees that $$3$$ does not have this property on the grid. It is a factor of $$9$$, which is the product of $$2+\sqrt{-5}$$ and $$2-\sqrt{-5}$$, but it is a factor of neither of them. So it can get lost, and this is why there were two ways.

"And your $$Q$$?" asks the Skeptic.

$$Q$$ is a factor of the numbers that it contains. So Cleo takes two numbers $$r$$ and $$s$$ whose product is in $$Q$$, and supposes that $$r$$ is not in $$Q$$. She has already seen that she can then get from $$r$$ to $$1$$ or to $$-1$$ by adding some number $$m$$ in $$Q$$. She multiplies this by $$s$$:

$$r+m=\pm1,\qquad rs+ms=\pm s.$$

Both $$rs$$ and $$ms$$ are in $$Q$$, so their sum is too, and this means that $$s$$ is in $$Q$$.

So $$Q$$ cannot get lost either, and an ideal like this is called a **prime ideal**. It is the same as with whole numbers, says Ada. Every ideal can be taken apart into prime ideals, and there is only one way to do this, apart from the order.

This time, the Skeptic has no objection, and Cleo can repeat her explanation word for word. If a product of two ideals is a square, every prime ideal appears in it an even number of times. If the two have no common factor, all copies of a prime ideal are in the same one. So each of them is a square.

## Where does the 2 come from?

Now they can go back to the equation. For every solution without a common factor, the ideal $$(x+y\sqrt{-5})$$ is the square of another ideal $$I$$. If $$I$$ comes from a number $$a+b\sqrt{-5}$$, then $$x+y\sqrt{-5}$$ is the square of this number, and they get Cleo's formula. But if $$I$$ is slanted, there is no number that she could square. These are the solutions that were missing.

Cleo has an idea. $$Q$$ is slanted, but $$Q\cdot Q$$ comes from a number, and a number can be squared. Perhaps this happens whenever two slanted ideals are multiplied. Then she could take one slanted ideal and multiply $$I$$ by it.

She takes the simplest one that she can find, $$(2)+(1+\sqrt{-5})$$, which contains all corners for which $$a+b$$ is even, and calls it $$P$$. She multiplies $$Q$$ by $$P$$ and gets $$(1-\sqrt{-5})$$. Then she tries some other slanted ideals, and it works every time.

Ada says that this is no accident. It can be proved that all slanted ideals on this grid have the same shape, only turned and enlarged, and that the product of any two of them comes from a number. So any slanted ideal would do. But $$P$$ is a good choice, because $$P\cdot P$$ is simply $$(2)$$ (Figure 7).

<figure>
  <img src="{{ site.baseurl }}/images/posts/unique-factorization/7.png" alt="Figure 7: The ideal P, and the product of P with itself" loading="lazy">
  <figcaption>Figure 7: The ideal P, and the product of P with itself</figcaption>
</figure>

So if $$I$$ is slanted, then $$I\cdot P$$ comes from a number $$a+b\sqrt{-5}$$, and Cleo can square it:

$$(I\cdot P)\cdot(I\cdot P)=(I\cdot I)\cdot(P\cdot P)=(x+y\sqrt{-5})\cdot(2).$$

She wanted $$x+y\sqrt{-5}$$, but since she has multiplied by $$P$$ twice, she gets twice as much:

$$(a+b\sqrt{-5})^2=2\,(x+y\sqrt{-5}).$$

"This is the 2 that should not be there," says Ben.

He checks it with his own yard. There, $$I$$ is $$Q$$, and $$Q\cdot P$$ comes from $$1-\sqrt{-5}$$. The square of this number is $$-4-2\sqrt{-5}$$, and half of it is $$-2-\sqrt{-5}$$. Apart from the signs, these are the 2 and the 1 of his yard.

So the missing solutions have a formula too. It is the first one, divided by 2:

$$x=\frac{a^2-5b^2}{2},\qquad y=ab,\qquad z=\frac{a^2+5b^2}{2}.$$

Here, $$a$$ and $$b$$ must both be odd. If only one of them is odd, $$x$$ and $$z$$ are not whole numbers, and if both are even, the solution has the common factor 2. With $$a=1$$ and $$b=1$$, they get Ben's own yard, and with $$a=3$$ and $$b=1$$, the yard of 7 by 7.

An ideal either comes from a number or is slanted, and there is no third case. So every solution without a common factor comes from one of the two formulas, and Ben has all of them.

## Closing

It is late in the afternoon, and nobody has touched the bricks yet. Ben cuts the slab of 2 by 2 into four and carries all nine of them into the yard. Ada and Cleo start in two opposite corners and work towards each other, while the Skeptic kneels behind them and checks with a level whether every brick is straight. The last one goes into the middle. Nothing is missing, and nothing is left over.

"Now you know all the yards that can be paved in this way," the Skeptic says to Ben, "and you own the smallest one."

"It is large enough for four chairs," says Ben, and he goes into the house to get them.

They sit outside until it gets dark. Somebody has left the light on in the kitchen, and it falls through the window onto the new bricks. Ben tries to remember which four of them used to be one slab, but he can no longer tell.

## Appendix

**The two factors have nothing in common.** In the article, we use this for ideal factors too, so we show it for prime ideals. Suppose that $$x$$, $$y$$ and $$z$$ have no common factor and $$x^2+5y^2=z^2$$. Then $$z$$ is odd, because if $$x$$ and $$y$$ were both odd, $$x^2+5y^2$$ would leave the remainder 6 when divided by 8, and no square does this. $$z$$ is not divisible by 5 either, because otherwise $$x$$ would be too, and then also $$y$$. If a prime ideal contains both $$x+y\sqrt{-5}$$ and $$x-y\sqrt{-5}$$, it contains $$2x$$, $$10y$$ and $$z^2$$. Since $$z$$ has no common factor with $$10$$, it also contains $$x$$ and $$y$$, and then $$1$$, which is impossible.

**The product $$P\cdot P$$.** $$P$$ is $$(2)+(1+\sqrt{-5})$$. We expand the product and take out the factor $$2$$:

$$\begin{aligned}P\cdot P&=(4)+(2+2\sqrt{-5})+(-4+2\sqrt{-5})\\&=(2)\cdot\big[(2)+(1+\sqrt{-5})+(-2+\sqrt{-5})\big].\end{aligned}$$

If we take $$1+\sqrt{-5}$$ and subtract $$-2+\sqrt{-5}$$ and $$2$$, we get $$1$$, so the brackets contain all the numbers of the grid, and $$P\cdot P$$ is $$(2)$$.

**The product $$Q\cdot P$$.** The number $$1-\sqrt{-5}$$ is in $$Q$$ and in $$P$$, and we can also write $$Q$$ as $$(3)+(1-\sqrt{-5})$$ and $$P$$ as $$(2)+(1-\sqrt{-5})$$. Since $$6$$ is the product of $$1-\sqrt{-5}$$ and $$1+\sqrt{-5}$$, all parts of $$Q\cdot P$$ have the factor $$1-\sqrt{-5}$$:

$$Q\cdot P=(1-\sqrt{-5})\cdot\big[(1+\sqrt{-5})+(3)+(2)+(1-\sqrt{-5})\big].$$

The brackets contain $$3-2=1$$, so $$Q\cdot P$$ is $$(1-\sqrt{-5})$$.

## Notes

- **Signs.** Cleo's rule is only true up to a minus sign. For example, $$-4$$ and $$-9$$ have the product $$36$$, but they are not squares. In the article, this makes no difference. The equation only contains $$x^2$$ and $$y^2$$, so we can always choose the signs of $$x$$ and $$y$$ so that there is no minus sign.
- **Numbers from relations.** Ada's idea is a simple case of [the Yoneda lemma]({% post_url 2026-12-31-polymorphism-2-the-yoneda-lemma %}), which says that a thing is determined by its relations to all the others. We can also be sure that the new numbers do not lead to a contradiction, because they are made of numbers that are already there. $$a+b\sqrt{-5}$$ can be defined as a pair $$(a,b)$$ of whole numbers, and an ideal is a set of numbers.
- **Could we not add $$q$$ as a number?** There is a complex number whose square is $$2+\sqrt{-5}$$, and $$Q$$ contains exactly those numbers of the grid that are its multiples, if we allow all algebraic integers as factors. But every new number turns the grid into a larger set of numbers, where factors can be missing again. With ideals, we can stay on the grid.
- **Prime ideals.** An ideal is a prime ideal if it does not contain all the numbers of the grid, and if it contains one of the two factors whenever it contains a product. Richard Dedekind proved that every ideal except $$(0)$$ and $$(1)$$ is a product of prime ideals in exactly one way, apart from the order. This is true for the numbers of the grid and for many other sets of numbers like it, but not for all of them.
- **Ideal numbers.** In 1847, Gabriel Lamé presented a proof of Fermat's Last Theorem to the Academy in Paris. Like Cleo, he wrote a sum as a product of complex numbers, and he took for granted that these can be taken apart in only one way. Joseph Liouville doubted this at once. Ernst Kummer had already shown that it is not always true, and to repair it, he had introduced "ideal numbers", which he described by saying which numbers they divide. Dedekind replaced each of them in 1871 by the set of all the numbers that it divides, and this is where the word "ideal" comes from.
- **Other grids.** The number of different shapes is called the **class number**. It is always finite, and for the grid in this article, it is 2. Suppose that the rectangles are 1 wide and $$\sqrt n$$ high, where $$n$$ is a whole number without a square factor. (For some $$n$$, the theory also uses the points in the middle of the rectangles.) There are exactly nine values of $$n$$ for which there is only one shape: 1, 2, 3, 7, 11, 19, 43, 67 and 163. Carl Friedrich Gauss supposed that the list was complete, and this was proved by Kurt Heegner, Alan Baker and Harold Stark between 1952 and 1967.

## References

- Richard Dedekind, *Theory of Algebraic Integers*, 1877 (English translation by John Stillwell, 1996)
- Franz Lemmermeyer, *Jacobi and Kummer's Ideal Numbers*, 2009
- David A. Cox, *Primes of the Form x² + ny²*, 2nd edition, 2013
