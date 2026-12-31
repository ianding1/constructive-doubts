---
layout: post
title: "Homotopy Type Theory, Part 3: Higher Inductive Types and the Circle"
subtitle: "Why is going around once not the same as standing still?"
description: "How to define a circle inside type theory, and how to prove that paths around it are counted by the integers."
date: 2026-12-25 00:04:00 -0800
tags: [mathematics]
featured: true
series: type-theory
part: 3
short_title: "Higher Inductive Types and the Circle"
---
*This is the sequel to [Part 1, on proofs of equality and the univalence axiom]({% post_url 2026-12-25-type-theory-1-equality-and-univalence %}) and [Part 2, on cubical type theory]({% post_url 2026-12-25-type-theory-2-cubical-type-theory %}).*

As everyone was leaving last time, the Skeptic called the friends back with a question. He asked whether they could define a new type that has only one element, and a path that starts from this element and comes back to it, and whether going around this path once is the same as standing still.

The paths in this question are proofs of equalities. Last time it was agreed that a proof of $$x=y$$ is a machine with a slider. When the slider is at $$0$$ the result is $$x$$, when it is at $$1$$ the result is $$y$$, and pushing the slider leads from $$x$$ to $$y$$. The simplest path of all is called $$\mathsf{refl}$$. Wherever the slider is, it stays in the same place.

A few days later, they meet again, and this time, the friends make the following claim:

> It is possible to define a type that contains a path starting from some element and returning to it, such that this path is not equal to standing still.

The Skeptic does not think that this can be done. If a path starts from $$x$$ and comes back to $$x$$, then walking it is the same as not walking at all. He admits that last time they saw a path from $$\square$$ back to $$\square$$ along which red and blue changed places, and that this really was different from standing still. But the two ends of that path were types. Types have elements inside them, so there was something to change places. If the two ends are just one solitary element with nothing inside it, he does not see what could possibly be different after going around.

<!--more-->

## Putting a path into a definition

Ada goes first. In the past, she says, to define a type was to say how its elements are obtained. The definition of the square has two rules: red is an element, and blue is an element. The definition of the natural numbers also has two rules: $$0$$ is a natural number, and adding a bead in front of a natural number gives another natural number.

The type that she wants to define now is written $$\bigcirc$$, and it too has just two rules:

> First, $$\mathsf{base}$$ is an element of $$\bigcirc$$.
>
> Second, $$\mathsf{loop}$$ is a proof of $$\mathsf{base}=\mathsf{base}$$.

The first rule is like the earlier ones, because what it puts in is an element. The second rule is new, because what it puts in is a path, which starts from $$\mathsf{base}$$ and comes back to $$\mathsf{base}$$ (Figure 1).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/1.png" alt="Figure 1: A definition can contain elements, and it can also contain paths" loading="lazy">
  <figcaption>Figure 1: A definition can contain elements, and it can also contain paths</figcaption>
</figure>

The Skeptic looks at the picture and laughs. This can hardly be a circle, he says. It has no center and no radius, and nothing even says that it is round. Ada admits that drawing it as a circle only helps us to think. The Clerk's book contains those two rules and nothing else, but her point is precisely that with only these two rules, we can learn a good deal about the circle.

The Skeptic turns to the Clerk and asks whether he can make sense of such a definition. The Clerk opens his book and says that it is not difficult. $$\mathsf{loop}$$ is a proof of an equality, so it is a machine with a slider, and both $$\mathsf{loop}(0)$$ and $$\mathsf{loop}(1)$$ are $$\mathsf{base}$$. When the slider is in the middle, $$\mathsf{loop}(i)$$ is also an element of $$\bigcirc$$. It contains the unknown variable $$i$$, so it cannot be computed any further, and he simply writes it down as it is (Figure 2).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/2.png" alt="Figure 2: Pushing the slider of loop" loading="lazy">
  <figcaption>Figure 2: Pushing the slider of loop</figcaption>
</figure>

The Skeptic is still uneasy, because he remembers what happened the first time. Cleo added a new rule to type theory, and as a result, the machine stopped. He is afraid that the same thing will happen again. Ada answers that this time, nothing has been added to the existing types. The square and the natural numbers are just as they were, and she has only defined a new type. Whether the machine stops depends on whether they can also explain clearly how the new type is used.

## Machines that start from the circle

To use a type means to build a machine that takes in elements of the type and sends out some result. Cleo thinks that a machine that takes in $$\bigcirc$$ should be easy to build. $$\bigcirc$$ has only one element, $$\mathsf{base}$$, so it is enough to say what is sent out for $$\mathsf{base}$$. Suppose that it is $$a$$. She hands this machine to the Clerk, and he sends it back:

```
error: Missing cases: m (loop i)
```

The Clerk says that, as he noted a moment ago, $$\mathsf{loop}(i)$$ is an element of $$\bigcirc$$ too. The machine may receive it, and Cleo has not said what should be sent out in that case.

Ada suggests that Cleo look at how the earlier types work. The definition of the square has two elements, red and blue, so a machine must say what it sends out for red and what it sends out for blue. For the natural numbers we use induction. We say what is sent out for $$0$$, and then how to get from one result to the next when a bead is added. So **a machine must specify as many things as there are rules in the definition, and each thing has the same form as the rule it corresponds to**. The definition of the circle contains an element and a path, so what must be specified is also an element and a path (Figure 3).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/3.png" alt="Figure 3: The rules in a definition, and what a machine must specify" loading="lazy">
  <figcaption>Figure 3: The rules in a definition, and what a machine must specify</figcaption>
</figure>

The Skeptic asks why it should be a path. Ben pushes the slider and invites him to look for himself (Figure 4):

1. When the slider is at $$0$$, the machine receives $$\mathsf{loop}(0)$$, which is $$\mathsf{base}$$, so it must send out $$a$$.
2. When the slider leaves $$0$$, $$\mathsf{loop}(i)$$ moves along the circle, and the result may move along with it, from $$a$$ to somewhere else.
3. When the slider reaches $$1$$, the machine receives $$\mathsf{loop}(1)$$, which is $$\mathsf{base}$$ again, so the result must be back at $$a$$.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/4.png" alt="Figure 4: As the slider is pushed, the result moves too" loading="lazy">
  <figcaption>Figure 4: As the slider is pushed, the result moves too</figcaption>
</figure>

So as the slider is pushed from $$0$$ to $$1$$, the result starts from $$a$$ and comes back to $$a$$. This is a path from $$a$$ back to $$a$$, which we call $$l$$. The second thing to specify is therefore that when $$\mathsf{loop}(i)$$ is received, $$l(i)$$ is sent out.

The Skeptic looks for a counterexample. He deliberately specifies a path from $$a$$ to $$b$$, to see what will happen. The Clerk sends it back as usual:

```
error: a != b of type A
```

To show clearly what is wrong, Cleo draws it in another way, with the results of the machine **above** the circle. Over each position on the circle stands a post, which holds all the possible results, and whatever is sent out for that position is marked as a point on the post. As we go around the circle, these points form a line hanging above it. Ben's line starts from $$a$$, goes around once, and meets its own beginning (Figure 5, left). The Skeptic's line goes around once and ends at $$b$$, and does not meet its beginning (Figure 5, right). For the same $$\mathsf{base}$$, his machine would have to send out both $$a$$ and $$b$$, which is a contradiction.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/5.png" alt="Figure 5: Drawing the results above the circle" loading="lazy">
  <figcaption>Figure 5: Drawing the results above the circle</figcaption>
</figure>

So the Clerk writes the instructions into his book:

> To build a machine of type $$\bigcirc\to A$$, give an element $$a:A$$ and a path $$l:a=a$$.

Following this rule, Cleo builds another machine, whose type is $$\bigcirc\to\bigcirc$$. It receives positions on the circle and sends out positions on the circle, but in the opposite direction. For $$\mathsf{base}$$ it sends out $$\mathsf{base}$$, and for $$\mathsf{loop}(i)$$ it sends out $$\mathsf{loop}(\bar i)$$. While the received position travels one way around the circle, the position sent out travels the other way, and both return to the start at the same time (Figure 6). This time the Clerk does not send it back.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/6.png" alt="Figure 6: A machine that goes the opposite way" loading="lazy">
  <figcaption>Figure 6: A machine that goes the opposite way</figcaption>
</figure>

## A first attempt

They have the circle, and they know how to use it. The Skeptic reminds them that they have not yet begun on the actual claim, that $$\mathsf{loop}$$ is not equal to $$\mathsf{refl}$$. The Clerk will want to have a machine that turns a proof of the opposite into an element of the empty type:

$$(\mathsf{loop}=\mathsf{refl})\to\bot.$$

Cleo asks whether that even needs a proof. They are written differently, and the Clerk can see that for himself. The Skeptic replies that $$a+b$$ and $$b+a$$ are written differently too, and yet they are equal. The Clerk agrees. When two things are written differently, this only means that he cannot confirm by himself that they are equal, and not that they are different.

To show that two things are equal, it is enough to produce a path that connects them. To show that they are not equal, there is no such ready-made method. Ben thinks for a while, and proposes an indirect one.

Suppose that $$x$$ and $$y$$ are equal, so there is a path $$p$$ from $$x$$ to $$y$$. Take any machine $$h$$, and put into it every position along the path, so that it sends out $$h(p(i))$$. When the slider is at $$0$$ this is $$h(x)$$, and when it is at $$1$$ this is $$h(y)$$, so it is a path from $$h(x)$$ to $$h(y)$$ (Figure 7, top). In other words, **if two equal things are put into the same machine, the results must also be equal**. Conversely, if there is a machine that gives unequal results for $$x$$ and $$y$$, then $$x$$ and $$y$$ cannot be equal.

What they need to distinguish now are the two paths $$\mathsf{loop}$$ and $$\mathsf{refl}$$. So it is enough to find something that can be done to a path, do it to both of them, and get different results (Figure 7, bottom).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/7.png" alt="Figure 7: Using a machine to tell two things apart" loading="lazy">
  <figcaption>Figure 7: Using a machine to tell two things apart</figcaption>
</figure>

The Skeptic says that he would very much like to see what this something is.

Ben plans to use the kind of machine that they have just built, one that starts from the circle. If the positions along a path are put into it one after another, the results form a path too. Put in $$\mathsf{loop}$$, and what comes out is the specified $$l$$. Put in $$\mathsf{refl}$$, which always stays at $$\mathsf{base}$$, and what comes out always stays at $$a$$. As long as $$l$$ does not stay at $$a$$, the two can be told apart.

First he builds a machine that sends out squares. For $$\mathsf{base}$$ it sends out red, so next he needs a path from red back to red. The Skeptic immediately says that, as they saw last time, a color cannot change partway as the slider is pushed. To go from red back to red, the only way is to stay at red. Ben tries, and it is just as the Skeptic says. $$\mathsf{loop}$$ and $$\mathsf{refl}$$ give exactly the same result. He changes to natural numbers, but the only path from $$2$$ back to $$2$$ is again to stay at $$2$$ (Figure 8).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/8.png" alt="Figure 8: Sent into squares or natural numbers, loop is flattened to a point" loading="lazy">
  <figcaption>Figure 8: Sent into squares or natural numbers, loop is flattened to a point</figcaption>
</figure>

The Skeptic is pleased. For him, this proves that going around once is the same as standing still.

Ben does not agree. It shows only that the square and the natural numbers are too simple, because there is nowhere in them to go around. To see how $$\mathsf{loop}$$ is different, it has to be sent to a place where there already is a loop to go around.

## Coloring the circle

Ben does not know where to find such a place, but Cleo says that the Skeptic mentioned it himself. It is the path from $$\square$$ back to $$\square$$ that they saw last time. It is an equality between types. Put a square into the transporter and move it once along this path, and red becomes blue and blue becomes red. Let us call this path $$s$$.

So what the machine sends out should not be a color but a **type**. Types are themselves elements of a larger type, which is written $$\mathsf{Type}$$, and so a machine can send them out like anything else. Cleo builds a machine that starts from the circle and calls it $$\mathsf{Color}$$:

$$\mathsf{Color}:\bigcirc\to\mathsf{Type}.$$

For this, she specifies two things (Figure 9):

- For $$\mathsf{base}$$, send out the type $$\square$$.
- For $$\mathsf{loop}(i)$$, send out $$s(i)$$.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/9.png" alt="Figure 9: Color turns loop into the path that exchanges red and blue" loading="lazy">
  <figcaption>Figure 9: Color turns loop into the path that exchanges red and blue</figcaption>
</figure>

In the earlier picture, the posts above all the positions were the same. Now the post itself can vary with the position. What stands above each position is the type that belongs there.

The Skeptic does not let this pass. Above $$\mathsf{base}$$ is the square $$\square$$, but nobody has said what type is above the other positions on the circle.

Cleo has no answer ready, so Ada takes the question. There is no position on the circle such as "one third of the way around", she says. Apart from $$\mathsf{base}$$, the only thing that can be written is $$\mathsf{loop}(i)$$. So what the Skeptic is really asking is what kind of type $$s(i)$$ is. This was answered last time. In the middle of the slider there is a glue type, and its rule is as follows:

> Take a type as a backing, which stays the same from one end to the other. On top of it, a type may be attached at each of the two ends, $$0$$ and $$1$$. The requirement is that between an attached type and the backing there is a pair of conversion functions, and that going there and back changes nothing. When the slider is pushed to an end, what we see is the type attached at that end.

$$s$$ starts from $$\square$$ and returns to $$\square$$, so squares are attached at both ends, and for the backing we choose the triangle $$\triangle$$ (Figure 10). Last time there were already two pairs of functions converting between squares and triangles. At the $$0$$ end, the square is attached by $$e$$, which matches the same colors. At the $$1$$ end it is attached by $$e'$$, which crosses the two colors, so the red square is attached to the blue triangle and the blue square to the red triangle.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/10.png" alt="Figure 10: The type in the middle, and its two elements" loading="lazy">
  <figcaption>Figure 10: The type in the middle, and its two elements</figcaption>
</figure>

So the type in the middle is neither $$\square$$ nor $$\triangle$$. It is "a backing of triangles with squares attached to its two ends in this way". An element of it is a triangle on the backing, together with an agreement about which square to hand over at each end. There are two elements in all:

- A red triangle on the backing, which hands over a red square at the $$0$$ end and a blue square at the $$1$$ end.
- A blue triangle on the backing, which hands over a blue square at the $$0$$ end and a red square at the $$1$$ end.

The Skeptic stares at the first of these for a long time. Should it count as red, he asks, or as blue?

Ada says that there is no definite answer to this question. Seen from the $$0$$ end, it is a red square that has slid over. Seen from the $$1$$ end, it is a blue square that has slid over. When the red square drops onto the backing, it is a red triangle all the way across, and does not suddenly change color anywhere. It is only that at the other end, what is attached above it is the blue square instead.

Cleo draws the two elements above every position, and then joins the two ends of the circle together. Going around the circle once, red meets blue and blue meets red. So what lies above the circle is not two separate loops, but a single line that goes around twice before it meets its own beginning (Figure 11).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/11.png" alt="Figure 11: Above the circle is a line that closes up after two turns" loading="lazy">
  <figcaption>Figure 11: Above the circle is a line that closes up after two turns</figcaption>
</figure>

Cleo now has the thing that they were looking for. Given any path $$p$$ from $$\mathsf{base}$$ back to $$\mathsf{base}$$, put a red square above the starting point, move it along $$\mathsf{Color}(p(i))$$, and see what comes out at the end. She asks the Clerk to compute it (Figure 12):

- For $$\mathsf{refl}$$, we stay at $$\mathsf{base}$$ the whole time. What is above is always $$\square$$ and does not vary with the slider, so the square is sent out unchanged. The result is **red**.
- For $$\mathsf{loop}$$, we move once along $$s$$. The result is **blue**.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/12.png" alt="Figure 12: The same action, with different results" loading="lazy">
  <figcaption>Figure 12: The same action, with different results</figcaption>
</figure>

The same thing was done to both paths. If $$\mathsf{loop}$$ were equal to $$\mathsf{refl}$$, red would be equal to blue, and from this we can make an element of $$\bot$$. This is the machine of type $$(\mathsf{loop}=\mathsf{refl})\to\bot$$ that the Clerk wanted to have. So $$\mathsf{loop}$$ is not equal to $$\mathsf{refl}$$, and the claim is true.

The Skeptic is silent for a while, and then admits that this time they really have produced a different path. The first discussion left open whether every proof of $$x=x$$ is equal to $$\mathsf{refl}$$, and now this has an answer as well. In the square and the natural numbers, it is true, and in $$\bigcirc$$, it is not.

## What about two turns?

The friends are about to pack up when the Skeptic speaks again. He accepts that one turn is different from standing still, and now he joins $$\mathsf{loop}$$ to itself. In the first turn, the red square becomes blue, and in the second, it becomes red again, which is exactly the result of not moving at all. So by the friends' own method, he says, two turns are equal to standing still.

Ben points out that the Skeptic has the argument the wrong way around. Different results show that two paths are different. But the same result does not show that two paths are the same, because it may only be that this particular action cannot tell them apart. The square has only two colors, so of course it can only tell whether the number of turns is odd or even (Figure 13).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/13.png" alt="Figure 13: Colors can only tell odd from even" loading="lazy">
  <figcaption>Figure 13: Colors can only tell odd from even</figcaption>
</figure>

Then please find an action that can tell them apart, says the Skeptic.

That is not difficult either, says Cleo. For each turn, add one to a number. Then however many turns are made, it never comes back to what it was. She is about to build the machine with natural numbers when the Skeptic asks about going around backward. Starting from $$0$$ and going around once in the other direction, what should the number be? Cleo then remembers that a path between types has to come from a pair of functions that convert there and back. The opposite of adding one is subtracting one, but one cannot be subtracted from the natural number $$0$$. So she includes the negative numbers too, and uses the **integers** $$\mathbb Z$$, that is, $$\cdots,-2,-1,0,1,2,\cdots$$. Adding one and subtracting one are a pair of functions that convert there and back. They give a path from $$\mathbb Z$$ back to $$\mathbb Z$$, and moving along it once adds one.

Following the example of $$\mathsf{Color}$$, Cleo builds another machine, $$\mathsf{Num}:\bigcirc\to\mathsf{Type}$$. For $$\mathsf{base}$$ it sends out $$\mathbb Z$$, and along $$\mathsf{loop}$$ it follows this add-one path.

The Skeptic knows by now what to ask, which is what stands above $$\mathsf{loop}(i)$$. Cleo is prepared as well, and the answer is again a glue type (Figure 14). The backing is the integers, and integers are attached at both ends, but in different ways. At the $$0$$ end they are attached by adding one. $$0$$ is attached to the $$1$$ on the backing, $$1$$ is attached to the $$2$$, and every number is shifted by one place. At the $$1$$ end, every number is attached to itself. So if we start from the integer $$0$$ at the $$0$$ end, we first drop onto the $$1$$ on the backing, slide along the backing to the other end, and hand over $$1$$, which is exactly one more.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/14.png" alt="Figure 14: Integers attached to integers, shifted by one" loading="lazy">
  <figcaption>Figure 14: Integers attached to integers, shifted by one</figcaption>
</figure>

After one full turn we are back at $$\mathsf{base}$$. Starting from $$0$$, one turn takes us to $$1$$, and another takes us to $$2$$, as on a spiral staircase with no top and no bottom (Figure 15).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/15.png" alt="Figure 15: Each turn goes up one floor" loading="lazy">
  <figcaption>Figure 15: Each turn goes up one floor</figcaption>
</figure>

With this staircase we can define the **number of turns** of a path. Start from $$0$$, move along $$\mathsf{Num}(p(i))$$, and the integer at the end is the number of turns of $$p$$, written $$\mathsf{Count}(p)$$. So $$\mathsf{Count}$$ is a machine that turns paths into integers:

$$\mathsf{Count}:(\mathsf{base}=\mathsf{base})\to\mathbb Z.$$

The Clerk computes some examples (Figure 16). Each turn forward adds one, and each turn backward subtracts one.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/16.png" alt="Figure 16: Numbers of turns computed by the Clerk" loading="lazy">
  <figcaption>Figure 16: Numbers of turns computed by the Clerk</figcaption>
</figure>

Two turns give $$2$$ and standing still gives $$0$$. Since $$2$$ is not equal to $$0$$, making two turns is not equal to standing still. In the same way, three turns, four turns and so on are all different from each other.

## If the turns are equal, are the paths equal?

The Skeptic is not finished. He opens his notebook and reads out what Ben said a moment ago: the same result does not show that two paths are the same. That was true of colors, and he sees no reason why it should not be true of the number of turns. There could be two different paths that happen to have the same number of turns.

He gives two paths on the spot. One is $$p$$: three turns forward, and then one turn backward. The other is $$q$$: one turn forward, one turn back, and then two turns forward. Both have $$2$$ as their number of turns, but they go about it quite differently.

Ben says that both can be compared with the simplest path of this kind, which just makes two turns. In general, for every integer $$n$$ there is a **standard path**, written $$\mathsf{Walk}(n)$$. $$\mathsf{Walk}(0)$$ is $$\mathsf{refl}$$, which stands still. $$\mathsf{Walk}(n)$$ makes $$n$$ turns forward, or backward if $$n$$ is negative. This is a machine in the opposite direction, which turns integers into paths:

$$\mathsf{Walk}:\mathbb Z\to(\mathsf{base}=\mathsf{base}).$$

In both $$p$$ and $$q$$, a turn forward and a turn backward cancel, and what is left is $$\mathsf{Walk}(2)$$. So $$p$$ is equal to $$q$$ (Figure 17).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/17.png" alt="Figure 17: Both are equal to the same standard path, so they are equal to each other" loading="lazy">
  <figcaption>Figure 17: Both are equal to the same standard path, so they are equal to each other</figcaption>
</figure>

The Skeptic shakes his head. His examples were simply too easy, he says. A path does not have to be made by joining a number of $$\mathsf{loop}$$s. It may have been made in some other way, and then nobody knows whether it can be cancelled down like this.

Ben understands that what he has to prove is that **every path is equal to the standard path with the same number of turns**:

$$\mathsf{Walk}(\mathsf{Count}(p))=p.$$

If this holds for an arbitrary path $$p$$, then two paths with the same number of turns must be equal.

To prove something about arbitrary paths, Ben's favorite tool is path induction, in which only the case where $$p$$ is $$\mathsf{refl}$$ has to be checked. Before he has finished speaking, the Skeptic reminds him with a smile that this is the mistake he made the first time. One end of the band must be free to move, or it cannot shrink, and here both ends of $$p$$ are fixed at $$\mathsf{base}$$. Ben smiles too. He frees the endpoint, so that $$p$$ goes from $$\mathsf{base}$$ to an arbitrary position $$y$$ on the circle, and hands it to the Clerk. The Clerk sends it back again:

```
error: Num y !=< ℤ
```

The Clerk explains that once the endpoint has been changed to $$y$$, what $$\mathsf{Count}(p)$$ produces is no longer an integer but an element of $$\mathsf{Num}(y)$$, and $$\mathsf{Walk}$$ accepts only integers. He writes the two types below each other, and what comes out of the first machine does not fit into the second one any more:

$$\begin{aligned}\mathsf{Count}&:(\mathsf{base}=y)\to\mathsf{Num}(y)\\\mathsf{Walk}&:\mathbb Z\to(\mathsf{base}=\mathsf{base})\end{aligned}$$

After some discussion, the friends divide the remaining work into three steps. First, Cleo will work out what $$\mathsf{Count}$$ actually produces when the endpoint is $$y$$. Then Ada will rewrite the rules of $$\mathsf{Walk}$$, so that it accepts such things. Finally, Ben will use path induction.

## Points on the staircase and paths on the circle

The first step is Cleo's. The Skeptic asks her what the number of turns is for a path that makes a little more than one turn and stops partway. It would be wrong to say $$1$$, and just as wrong to say $$2$$.

Cleo points to the spiral staircase. To count turns, we start from floor $$0$$, and wherever the path on the circle goes, we follow it on the staircase. If the path ends at $$\mathsf{base}$$, we stop on some floor, and get an integer. If it stops partway, we stop between two floors, and what we get is a **point on the staircase**, directly above the endpoint $$y$$ of the path (Figure 18, left). This is the element of $$\mathsf{Num}(y)$$ that the Clerk was talking about. It is computed exactly as before, starting from $$0$$ and moving along $$\mathsf{Num}(p(i))$$.

Cleo has already thought about the second step as well. We need to get from a point on the staircase to a path on the circle, and she thinks that this is easy too. Start from floor $$0$$ and walk along the staircase to the point, then project the route down onto the circle, and it is a path from $$\mathsf{base}$$ to $$y$$ (Figure 18, right). If the point happens to be floor $$n$$, its projection makes $$n$$ turns, which is the original $$\mathsf{Walk}(n)$$. If it is a little above floor $$1$$, its projection makes one turn and then goes a little further.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/18.png" alt="Figure 18: From a path to a point, and from a point to a path" loading="lazy">
  <figcaption>Figure 18: From a path to a point, and from a point to a path</figcaption>
</figure>

## The rule for getting a path from a point

The Skeptic thinks that it is a beautiful picture, but the Clerk has not written anything down. There is no such word as "projection" in his book, he says, and he asks them to state it according to the rules.

Ada takes over. The new version of $$\mathsf{Walk}$$ has to be specified for every position $$y$$ on the circle. It receives an element of $$\mathsf{Num}(y)$$ and sends out a path from $$\mathsf{base}$$ to $$y$$, and so its type is

$$\mathsf{Walk}:(y:\bigcirc)\to\mathsf{Num}(y)\to(\mathsf{base}=y).$$

(When it is clear which $$y$$ is meant, we leave it out and write $$\mathsf{Walk}(n)$$ as before.) This is a machine that starts from the circle, so two things have to be specified.

The first is what to do when $$y$$ is $$\mathsf{base}$$. In this case what is received is an ordinary integer $$n$$, and the original standard path $$\mathsf{Walk}(n)$$ is sent out.

The second is what to do when $$y$$ is $$\mathsf{loop}(i)$$. The Skeptic interrupts. In this case, what is received lies between two floors, and we cannot even say which floor it is on, so he does not see how the machine can know what to send out.

Ada answers that we can say it clearly. What is received is an element of $$\mathsf{Num}(\mathsf{loop}(i))$$, and Cleo has just explained that this is a glue type. Its backing is the integers, attached by adding one at the $$0$$ end, and to itself at the $$1$$ end. Suppose that the element received has the number $$2$$ on the backing. Then it hands over $$1$$ at the $$0$$ end and $$2$$ at the $$1$$ end, and in between it is always "$$2$$ on the backing". This is exactly the part of the staircase from floor $$1$$ to floor $$2$$ (Figure 19, first two rows). So we only have to look at the number on the backing to know which part of the staircase it is: **an element with $$m$$ on the backing is the part from floor $$m-1$$ to floor $$m$$**.

Ada therefore gives this rule. From the element it receives, the machine takes the number $$m$$ on the backing. It first makes $$m-1$$ turns (backward, if this is negative), and then goes along $$\mathsf{loop}$$ as far as $$\mathsf{loop}(i)$$. For example, if $$2$$ is on the backing, it makes one turn, and then goes from $$\mathsf{base}$$ to $$\mathsf{loop}(i)$$ (Figure 19, third row). The path starts at $$\mathsf{base}$$ and ends at $$\mathsf{loop}(i)$$, which is just what is required.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/19.png" alt="Figure 19: A point on the staircase, an element of the glue type, and the path sent out" loading="lazy">
  <figcaption>Figure 19: A point on the staircase, an element of the glue type, and the path sent out</figcaption>
</figure>

The Skeptic has not forgotten what happened to him before. A machine that starts from the circle must meet its own beginning after one turn. He pushes the slider to both ends, and tries several numbers to see whether the second specification agrees with the first. For example, when $$2$$ is on the backing and the slider is pushed to $$1$$, the path sent out by the second specification makes one turn and then goes all the way along $$\mathsf{loop}$$. What the first specification sends out is $$\mathsf{Walk}(2)$$, which makes two turns. The two agree. The same reasoning works for every other integer on the backing, and the details are in the appendix. The Skeptic can find nothing wrong, and only then does the Clerk write it into his book.

## The band and the staircase shrink together

The third step is Ben's. He writes down the equality to be proved once more,

$$\mathsf{Walk}(\mathsf{Count}(p))=p,$$

but this time the endpoint $$y$$ of $$p$$ can be any position on the circle, so at last path induction can be used. He only has to check the case where $$p$$ is $$\mathsf{refl}$$. $$\mathsf{refl}$$ stays where it is, so on the staircase we stay on floor $$0$$, and $$\mathsf{Count}(\mathsf{refl})$$ is $$0$$. The path that corresponds to floor $$0$$ is $$\mathsf{Walk}(0)$$, which is $$\mathsf{refl}$$. The Clerk checks it and does not send it back.

To the Skeptic this seems too easy. They are talking about an arbitrary path, however complicated it may be. Ben has checked only one path, which does not even move, and now he says that everything has been proved.

Ben asks him to watch the band shrink (Figure 20). Suppose that $$p$$ stops on floor $$2$$ of the staircase. Let its endpoint go back the way it came. The point on the staircase goes down with it, past floor $$1$$, and finally returns to floor $$0$$. However complicated $$p$$ is, the band and the point on the staircase always shrink together, and they arrive at the same place in the end. As they saw last time, path induction moves a conclusion along this very process. The equality is true for $$\mathsf{refl}$$. Let the endpoint go out again along the same route, and the conclusion is carried along with it all the way to $$p$$.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/20.png" alt="Figure 20: The endpoint goes back, and the point on the staircase goes back with it" loading="lazy">
  <figcaption>Figure 20: The endpoint goes back, and the point on the staircase goes back with it</figcaption>
</figure>

Finally, Ben sets $$y$$ back to $$\mathsf{base}$$. Now the point on the staircase is exactly the integer of some floor, which is the original number of turns, and the path obtained from it is the original standard path. So every path from $$\mathsf{base}$$ back to $$\mathsf{base}$$ is equal to the standard path with the same number of turns. The kind of path that the Skeptic was worried about does not exist.

## Some turns, and then some more

Cleo takes the opportunity to add that paths and integers can now be converted into each other (Figure 21). Start from a path, count its turns, and take the standard path, and we have the original path again. This is what Ben has just proved. Start from an integer $$n$$, take the standard path, and count its turns, and we have $$n$$ again, because each turn adds one to the count. Going there and back changes nothing. So by her favorite rule, this gives a proof that two types are equal:

$$(\mathsf{base}=\mathsf{base})=\mathbb Z.$$

The elements of the type on the left are all the paths from $$\mathsf{base}$$ back to $$\mathsf{base}$$. The equality says that the ways of going around the circle and returning to the start correspond one to one with the integers.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/21.png" alt="Figure 21: Converting between paths and integers" loading="lazy">
  <figcaption>Figure 21: Converting between paths and integers</figcaption>
</figure>

The Skeptic thinks for a long time and asks one last question. One path makes $$a$$ turns and then $$b$$ turns, and another one makes $$b$$ turns and then $$a$$ turns. He asks whether these are the same path. The two are done in exactly the opposite order, and he does not believe that they could be the same.

Ben says that now it is enough to compare the number of turns. The first path starts from $$0$$, adds $$a$$, and then adds $$b$$, so its number of turns is $$a+b$$. The second adds $$b$$ first and then $$a$$, so its number of turns is $$b+a$$ (Figure 22). If the turns are the same, the paths are the same. So all that they need to know is

$$a+b=b+a.$$

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/22.png" alt="Figure 22: First a turns, then b turns" loading="lazy">
  <figcaption>Figure 22: First a turns, then b turns</figcaption>
</figure>

For a moment nobody says anything, and then everyone laughs. This is the equality from the very beginning of the first discussion, the one that the Clerk could not see. At that time Ben proved it for the natural numbers by induction, and the same method works for the integers. None of them had imagined that it was also a statement about paths on a circle.

The Skeptic closes his notebook. He has no more questions.

## Closing

From beginning to end, the Clerk knew only two rules: an element, and a path from it back to itself. There was no center, no radius and no coordinates, and nothing was ever said about what it means to be continuous or curved. Yet the result, that paths around the circle returning to the start are determined by their number of turns, is a basic fact about the circle that mathematicians have known for a long time.

So a type can be seen not only as a collection of elements but also as a shape. The elements are points of the shape, the proofs of equalities are paths between points, and an equality between two paths is a surface stretched between them. In this view, although the type $$\square$$ is called the square, its shape is not the square of geometry. It has only the two elements red and blue, with no path between them, so its shape is just two separate points. The natural numbers are likewise a collection of separate points. The shape of $$\bigcirc$$ is a little richer, because there is a path that leads from its point around to itself. Type theory seen in this way is called **homotopy type theory**.

Looking back, all three discussions were about the same thing. The first left a gap. The rules did not say whether every proof of $$x=x$$ is equal to $$\mathsf{refl}$$. The second turned proofs of equalities into real paths, along which the transporter can compute. The third put a path into the definition of a type, and showed by computation that going around once really is not the same as standing still.

The Clerk collects their sheets and puts them into a file. He cannot close it yet, he says, because there is a form for every shape, and the form asks whether the circle is in one piece. Ben laughs, because anybody can see that. But the Clerk still needs a proof, so they agree to meet at his office in a few days.

Before they part, the Skeptic leaves them with a question, as he always does. A definition of a type can contain points, and it can contain paths, so perhaps it could also contain a surface. Imagine a type with a single point and a surface whose whole edge is gathered into that point, like a piece of cloth wrapped up into a ball. There are ways of going around on a sphere too, and he would like to know whether they can also be counted with integers, as they can on the circle.

This time the Clerk does not reach for his book. Among questions of this kind, he says, there are many whose answers nobody knows even today.

## Appendix: why the two specifications meet

The machine that gets a path from a point on the staircase specifies two things. The first is that when $$y$$ is $$\mathsf{base}$$ and the integer $$n$$ is received, it sends out $$\mathsf{Walk}(n)$$. The second is that when $$y$$ is $$\mathsf{loop}(i)$$, it takes the number $$m$$ on the backing, makes $$m-1$$ turns, and then goes along $$\mathsf{loop}$$ as far as $$\mathsf{loop}(i)$$. The Skeptic pushed the slider to both ends, and checked whether the results agree. He first chose the element with $$2$$ on the backing:

- When the slider is at $$0$$, the integer received is $$1$$. The path sent out by the second specification makes one turn and then does not take a single further step. The first specification sends out $$\mathsf{Walk}(1)$$, so the two agree.
- When the slider is at $$1$$, the integer received is $$2$$. The path sent out by the second specification makes one turn and then goes all the way along $$\mathsf{loop}$$. The first specification sends out $$\mathsf{Walk}(2)$$, which makes two turns, so the two agree again (Figure 23, top).

The Skeptic then chose the element with $$0$$ on the backing, which is the part from floor $$-1$$ to floor $$0$$. He thought that something might well go wrong here. When the slider is at $$1$$, the path sent out by the second specification makes one turn backward and then goes all the way along $$\mathsf{loop}$$. The first specification sends out $$\mathsf{Walk}(0)$$, which stands still. But the turn backward and the turn forward cancel, so the two still agree (Figure 23, bottom).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-3/23.png" alt="Figure 23: With the slider at 1, the two specifications must agree" loading="lazy">
  <figcaption>Figure 23: With the slider at 1, the two specifications must agree</figcaption>
</figure>

For any other integer on the backing the reasoning is the same. All that is needed is that $$\mathsf{Walk}(m-1)$$ joined to one $$\mathsf{loop}$$ is equal to $$\mathsf{Walk}(m)$$.

## Notes

- A type whose definition contains paths as well as elements is called a **higher inductive type**. An ordinary inductive type, such as the natural numbers, can contain only elements.
- The two things that a machine starting from the circle must specify make up the **induction principle** of the circle. It is a rule of the same kind as induction for natural numbers. It also covers the case in which the type of the result varies with the position on the circle. Getting a path from a point on the staircase is an example. What is sent out for each position $$y$$ is a machine that turns elements of $$\mathsf{Num}(y)$$ into paths. In this case the two ends of the path that must be specified lie in types that vary with the slider.
- As the previous article said, defining a type also means saying how to move things along it and how to fill edges in it. $$\bigcirc$$ does not vary with the slider, so things are moved along it unchanged. When an edge is filled in $$\bigcirc$$, the filled edge is kept as a new path in $$\bigcirc$$, just as it is. So when $$\mathsf{loop}$$ is joined to $$\mathsf{loop}$$, the Clerk does not simplify the result to anything else, and this is why it needs a separate proof that the number of turns determines the path.
- The $$\mathsf{ua}(e)$$ of the previous article is also a glue type. At its $$1$$ end, the backing itself is attached, and the correspondence is to stay fixed.
- The path from $$\square$$ back to $$\square$$ in the previous article was obtained by filling, which joined $$\mathsf{ua}(e)$$ to the reverse of $$\mathsf{ua}(e')$$. In this article the two backings are combined into one and the type is written down directly. The two paths move elements in exactly the same way, and they can be proved equal.
- A structure in which a type is placed above each position of something below is called a **fibration** in mathematics, and the type above a position is called its **fiber**.
- The line that closes up after two turns and the spiral staircase are called **covering spaces** of the circle, the number of turns is called the **winding number**, and the fact that paths from $$\mathsf{base}$$ back to $$\mathsf{base}$$ correspond one to one with the integers is usually stated as "the fundamental group of the circle is the integers".
- Taking the number on the backing out of an element is written `unglue` in Agda. For the slider at its two ends, the article explained only that two paths are equal. The Clerk also requires them to be written in the same way, so in the actual code filling is used to adjust the two ends until they match.
- The rule above can also be seen in another way. Move the machine $$\mathsf{Walk}$$ once along $$\mathsf{loop}$$, and require the result to be equal to the original. Computed by the "backward at the input, forward at the output" method of the previous article, this leads to exactly the same check.
- The proof in these sections comes from a 2013 paper by Daniel Licata and Michael Shulman, where it was written as a program and checked by a computer.
- The higher-dimensional ways of going around a sphere are called the **homotopy groups** of spheres. In general, they are still not completely understood.
- The arguments in this article have been checked in Cubical Agda. The Clerk can compute the results of the examples with colors and with numbers of turns by himself, and their proofs are just a `refl`. The examples that he sends back are also real results, and the article keeps only the main part of each error message.

## References

- Daniel R. Licata, Michael Shulman, *Calculating the Fundamental Group of the Circle in Homotopy Type Theory*, 2013: <https://arxiv.org/abs/1301.3443>
- The Univalent Foundations Program, *Homotopy Type Theory: Univalent Foundations of Mathematics*, 2013: <https://homotopytypetheory.org/book/>
- The Cubical Agda standard library: <https://github.com/agda/cubical>
