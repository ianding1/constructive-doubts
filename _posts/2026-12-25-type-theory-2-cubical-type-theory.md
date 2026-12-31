---
layout: post
title: "Homotopy Type Theory, Part 2: Cubical Type Theory"
subtitle: "How do we get a stuck machine running again?"
description: "How cubical type theory makes the univalence axiom compute, by turning proofs of equality into paths with a slider."
date: 2026-12-25 00:03:00 -0800
tags: [mathematics]
featured: true
series: type-theory
part: 2
short_title: "Cubical Type Theory"
---
*This is the sequel to [Part 1, on proofs of equality and the univalence axiom]({% post_url 2026-12-25-type-theory-1-equality-and-univalence %}).*

At the end of the last discussion, Cleo's transporter had stopped, and it refused to move.

Here is a short review. In type theory, "$$x$$ is equal to $$y$$" is a type $$x=y$$, and its elements are the proofs of the equality. With such a proof we can run a transporter, which replaces $$x$$ by $$y$$ inside a type. There is only one case inside the transporter: if the proof put in is $$\mathsf{refl}$$, which says that everything is equal to itself, then send everything out unchanged.

Later, Cleo proposed a new rule. The square $$\square$$ and the triangle $$\triangle$$ each have a red element and a blue element. She built a pair of functions $$e$$ that converts between them, and proposed that such a pair should give a proof that the two types are equal, $$\mathsf{ua}(e):\square=\triangle$$. The rule is very useful and does not lead to a contradiction, but the transporter does not recognize $$\mathsf{ua}(e)$$, and stops as soon as it is put in. The Clerk can accept what the result of the move should be, but he has no way of computing it.

After a break, the friends return to the table with a new claim:

> It is possible to build a transporter that computes a result even when it is given $$\mathsf{ua}(e)$$.

Everything works as it did before. The friends actually have to build the machine, the Skeptic looks for what is wrong with it, and the Clerk checks by the rules and never uses his own judgment. The Skeptic has also prepared two tests, both of them left over from last time:

- **Test one**: take Cleo's machine for joining triangles, move it over to squares, put in some real blocks, and see whether it joins them.
- **Test two**: send a red square out and back again, using $$\mathsf{ua}(e)$$ on the way there and the color-changing $$\mathsf{ua}(e')$$ on the way back, and see whether the Clerk can compute by himself that it has turned blue.

<!--more-->

## More and more patches

Cleo goes first, and her method is direct. She adds a case to the transporter: when it meets $$\mathsf{ua}(e)$$, it converts with $$e$$. She puts in a red square, the machine uses $$e$$ to turn it into a red triangle, and the triangle comes out.

The Skeptic nods and puts in a row of squares. The machine stops again, because $$e$$ can convert only a single square and does not know what to do with a row. Cleo quickly adds another case: for a row, convert each block in it.

The Skeptic puts in a joining machine. Cleo thinks for a while and adds yet another case: for a machine, first convert whatever goes in, then run the original machine, and then convert the result back.

The Skeptic asks how long she plans to go on adding patches.

Cleo is ready to add more, but Ada stops her. She has been comparing the patches, and she has noticed a pattern. They were written for $$\mathsf{ua}(e)$$, but what they describe is really the **structure of the type**, which has little to do with $$\mathsf{ua}(e)$$. Whatever we use for the move, moving a row always means moving each of its members, moving a pair always means moving both parts, and moving a machine always means moving backward at the input and forward at the output (Figure 1). There are only finitely many ways to build types, so this list of rules can be completed. And once the rules are written into the machine, nothing has to be done by hand again.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/1.png" alt="Figure 1: Moving according to the structure of the type" loading="lazy">
  <figcaption>Figure 1: Moving according to the structure of the type</figcaption>
</figure>

The friends feel that they are close, but the Skeptic points to the other input of the transporter. The structures of types may be finite in number, but the proofs of equalities are another matter, and he lists quite a few. A proof may be $$\mathsf{ua}(e)$$, or its reverse, or the result of joining two proofs, or something made by induction. However far the type is taken apart, in the end only a single blank is left, and then the machine still has to deal with the proof. If every form of proof needs a patch of its own, there will never be an end to them.

This time Ada has no answer either.

## A proof is a path with a slider

Ben takes up the problem. He thinks that the trouble is not with the transporter but with the proofs of equalities themselves. Last time, proofs were like objects with labels attached. This one is called $$\mathsf{refl}$$, that one is called $$\mathsf{ua}(e)$$, and all the machine could do was look up the label. But there is really only one thing that the transporter wants to know from a proof, which is how to get from $$x$$ to $$y$$.

Last time, Ben imagined a proof of an equality as a band with one end at $$x$$ and the other at $$y$$. Then it was only a picture to help him think, and the Clerk did not recognize it. Now he suggests turning it into a proper rule:

> A proof of $$x=y$$ is a machine $$p$$ with a **slider**. When the slider is pushed to the end marked $$0$$, the result is $$x$$. When it is pushed to the end marked $$1$$, the result is $$y$$.

We write $$i$$ for the position of the slider and $$p(i)$$ for the result, so the requirement is that $$p(0)$$ equals $$x$$ and $$p(1)$$ equals $$y$$ (Figure 2).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/2.png" alt="Figure 2: A proof with a slider" loading="lazy">
  <figcaption>Figure 2: A proof with a slider</figcaption>
</figure>

The Clerk likes this rule, because he does not need to learn anything new. To check whether $$p$$ is a proof of $$x=y$$, he only has to push the slider to both ends, compute each time, and compare with $$x$$ and $$y$$, all by his usual method.

The Skeptic asks what the result is when the slider is somewhere in the middle. The Clerk replies that in this case $$i$$ is a variable, like a bag that has not been opened, and he does not know whether it holds $$0$$ or $$1$$. $$p(i)$$ is an expression with an unknown in it, and when the computation reaches a point where it needs to know what $$i$$ is, it cannot go on. The slider is not a real ruler either. It has only the two endpoints $$0$$ and $$1$$, and there is no "half" or "one third" on it. The Skeptic writes this down in his notebook.

Then he brings out the proofs that he listed before, and asks Ben to rewrite them one by one with sliders.

First comes $$\mathsf{refl}$$. Ben says that this machine ignores the slider. Wherever $$i$$ is, the result is always $$x$$.

Next is reversing. Ben says that we only need to push the slider the other way. He writes $$\bar i$$ for the position of $$i$$ as seen from the other end, so $$\bar 0$$ is $$1$$ and $$\bar 1$$ is $$0$$. Then the reverse of $$p$$ is $$p(\bar i)$$. The path is the same path, but it is traveled from $$y$$ back to $$x$$ (Figure 3).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/3.png" alt="Figure 3: How different proofs move when the slider is pushed" loading="lazy">
  <figcaption>Figure 3: How different proofs move when the slider is pushed</figcaption>
</figure>

The Skeptic asks whether reversing twice gives back the original proof. He remembers that last time this had to be proved by path induction. Before Ben can speak, the Clerk answers. Seen from the other end twice, $$\bar{\bar i}$$ is just $$i$$, so $$p(\bar{\bar i})$$ is just $$p(i)$$. He can see this for himself, and no proof is needed.

The Skeptic brings out a step from last time's induction, which goes from $$a=b$$ to $${\textcolor{orange}{\bullet}} a={\textcolor{orange}{\bullet}} b$$. Ben says that this means adding a bead in front of $$p(i)$$. And it works for more than beads. Whatever machine $$h$$ we put $$p(i)$$ into, the result $$h(p(i))$$ is a path from $$h(x)$$ to $$h(y)$$. This gives a tool of type $$(x=y)\to(h(x)=h(y))$$ for every machine $$h$$.

The last one is joining, which has to make a proof of $$x=z$$ from proofs of $$x=y$$ and $$y=z$$. Without much thought, Ben says that we use the first half of the slider for the first path and the second half for the second. This is what the Skeptic has been waiting for. He opens his notebook and reads out what the Clerk said a moment ago: there is no "half" on the slider. Ben is taken aback. He admits that he cannot think of another way for now, and that it will have to wait, and the Skeptic makes another note.

## Are two machines equal?

Seeing that Ben is stuck, the Skeptic turns to another question, one that he already wanted to ask last time. By induction, it was proved that $$a+b=b+a$$ whatever $$a$$ and $$b$$ are. Now there is a machine that computes $$a+b$$ from $$a$$ and $$b$$, and another one that computes $$b+a$$, and he asks whether these **two machines themselves** are equal.

Of course they are, says Cleo. Whatever goes in, the results are equal. She hands in $$\mathsf{refl}$$ as the proof, and the Clerk sends it back immediately, because the two machines are written differently.

She then brings out the machine that came from the induction, which takes any $$a$$ and $$b$$ and hands over a proof of $$a+b=b+a$$. The Skeptic shakes his head. This machine has to receive $$a$$ and $$b$$ first, and only then can it show that two **results** are equal. His question is whether the two **machines** are equal before anything has been put in. Under last time's rules, there really was no way to get from the first to the second.

This machine was Ben's proof. He looks at it for a while, and says that it can be used in another way. He calls it $$H$$, and its type is

$$H:(a:\mathbb N)\to(b:\mathbb N)\to(a+b=b+a).$$

Given $$a$$ and $$b$$, it produces a proof. But now a proof is itself a machine with a slider, and only when it is also given the slider position $$i$$ does it produce the final result $$H(a,b,i)$$. So $$H$$ needs two things in all. One is the input $$a$$ and $$b$$, the other is the slider position $$i$$, and either of them may be given first (Figure 4).

If the input is given first, what remains is the slider. As the slider is pushed, the result goes from $$a+b$$ to $$b+a$$. This is what they already had last time.

If the slider position is given first, what remains is the input, so what we are holding is a machine that is waiting for input. When the slider is at $$0$$, it is the machine that computes $$a+b$$. When it is at $$1$$, it is the machine that computes $$b+a$$. Pushing the slider leads from one machine to the other, and by the new rule, this is exactly a proof that the two **machines** are equal.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/4.png" alt="Figure 4: Either one can be given first" loading="lazy">
  <figcaption>Figure 4: Either one can be given first</figcaption>
</figure>

The Clerk pushes the slider to both ends, checks each time, and does not send it back. This result is called **function extensionality**: if two machines $$f$$ and $$g$$ give equal results for every input, then the two machines are equal. As a type, it is

$$\big((x:A)\to(f(x)=g(x))\big)\to(f=g).$$

Under last time's rules it could only be added as an axiom, and the transporter would have stopped when it met it, just as it stopped at $$\mathsf{ua}(e)$$. Now it is a **theorem** with a proof, and the proof is just a change of order.

The Skeptic finds this suspicious. Suppose there are two programs that sort numbers, he says. One keeps swapping neighbors, and the other splits the list in half, sorts each half, and merges them. Their code is different, and one is much faster than the other. According to Ben, these two would be equal as well.

Ben says that if the question is whether the two pieces of code are the same, then of course they are not. But the equality here is concerned only with what goes in and what comes out, not with how the result is computed in between, or how quickly. For every list of numbers the two programs give equal results, so as machines they are equal. The Clerk adds that when he compares things himself, he still looks at how they are written. He will not recognize by himself that they are equal, so someone has to hand him the proof.

## A transporter with a single input

Now that proofs have sliders, the transporter has to be rebuilt as well. Cleo wants to start immediately, but Ada asks her to wait until the rules have been written down clearly.

The old transporter had two inputs, one for the type with a blank and one for the proof of the equality. Ada says that since a proof is now $$p(i)$$, we may as well put it straight into the blank. For example, suppose the type with a blank is "a row of $$\underline{\quad}$$", written $$\mathsf{Row}_{\underline{\quad}}$$, and the proof is $$p:\square=\triangle$$. Filling it in gives $$\mathsf{Row}_{p(i)}$$. When the slider is at $$0$$ this is a row of squares, and when it is at $$1$$ it is a row of triangles. In this way the two inputs become one. All that goes in is a **type with a slider**, $$A(i)$$, and what the transporter makes from it is a machine of type $$A(0)\to A(1)$$ (Figure 5).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/5.png" alt="Figure 5: Two inputs become one" loading="lazy">
  <figcaption>Figure 5: Two inputs become one</figcaption>
</figure>

Inside the machine are the rules that Ada found earlier. The Skeptic asks her to go through them one at a time, and to show how the things inside actually move as the slider is pushed (Figure 6).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/6.png" alt="Figure 6: How each kind of type slides" loading="lazy">
  <figcaption>Figure 6: How each kind of type slides</figcaption>
</figure>

A square does not vary with the slider, so its elements always remain themselves and can be sent out unchanged. In the figure this is drawn as a gray double line, whose two ends are the same thing. For a row and for a pair, each member slides across on its own.

At the machine, the Skeptic interrupts. Suppose the type is $$B(i)\to C(i)$$. Then the original machine has the type $$B(0)\to C(0)$$, and the transporter has to turn it into a new machine of type $$B(1)\to C(1)$$. What is put into the new machine is an element of $$B(1)$$, but the original machine accepts only elements of $$B(0)$$, so he does not see how it can run. Ada says that here, the sliding takes a detour. First, what was put in slides backward along $$B(i)$$ to the $$0$$ end. There the original machine runs. Then the result slides along $$C(i)$$ to the $$1$$ end and is sent out. The slider can be pushed in either direction, so sliding backward uses the same transporter.

With these rules, Cleo soon has the machine built. She announces that from beginning to end this machine never asks which kind of proof was put in, so the complaint about endless patches no longer applies.

The Skeptic disagrees. In his view the difficulty has only been moved to another place. The proof has been put into the type, so if there are countless forms of proof, there must be just as many forms of $$A(i)$$.

This time it is the Clerk who answers. He says that the situation is different. A proof is now a machine, and $$p(i)$$ is an expression that can be computed. Whether $$p$$ comes from reversing or from induction, he will first go on computing $$A(i)$$ until its outermost structure appears, and he can see clearly whether it is a row, a pair or a machine. Only then does he choose the rule that applies. There is no limit to the ways of making proofs, but there are only a few structures that can appear in the end.

So the Skeptic counts these structures carefully, and finds that two are missing. The first is **equality**. $$x=y$$ is also a type, and its two ends may vary with the slider. The second is $$\mathsf{ua}(e)$$ itself. By the new rule it should also be a type with a slider, which is a square at $$0$$ and a triangle at $$1$$, but no one has said what it is in between.

Ben decides to deal with equality first.

## An equality whose two ends both move

Suppose there is an equality whose two ends both move with a slider $$j$$, written $$x(j)=y(j)$$. We already have a proof $$p$$ of $$x(0)=y(0)$$, and we want to move it to a proof of $$x(1)=y(1)$$.

Ben draws what he has (Figure 7, left). The bottom edge is $$p$$, going from $$x(0)$$ to $$y(0)$$. The left edge is the path taken by the left end, from $$x(0)$$ to $$x(1)$$. The right edge is the path taken by the right end, from $$y(0)$$ to $$y(1)$$. Pushing the slider $$j$$ makes the two ends of the bottom edge slide upward along the paths on the left and right. The three edges are connected end to end and form three sides of a square. Only the top is missing, and it should go from $$x(1)$$ to $$y(1)$$, which is exactly the proof we are looking for.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/7.png" alt="Figure 7: Moving an equality means filling in the fourth edge" loading="lazy">
  <figcaption>Figure 7: Moving an equality means filling in the fourth edge</figcaption>
</figure>

The Skeptic looks at the picture and opens his notebook. The joining that Ben still owes him, he says, looks just like this. Keep the left end fixed at $$x$$, let the right end move along $$q$$ from $$y$$ to $$z$$, and let the bottom edge be $$x=y$$. Then the missing top edge is $$x=z$$ (Figure 7, middle). The left edge does not move, and both its ends are $$x$$. If it is shrunk to a point, the bottom edge swings around $$x$$ like a fan (Figure 7, right). The two problems are really the same problem.

Ben thanks him, but the Skeptic says that it is too early for thanks. He sees no reason to believe that the fourth edge always exists.

Ben thinks about it, and goes back to what equality means. He admits that defining a proof as a machine with a slider says only what its two ends are. It does not guarantee that $$x=y$$ and $$y=z$$ give $$x=z$$. But a relation that cannot do this does not deserve to be called equality. Before, path induction guaranteed it. Now that proofs are defined in a new way, the guarantee has to be written into the rules again. So this is not an extra demand. It is part of what the word "equal" means. He calls this rule **filling**:

> Whenever three edges are connected end to end, there is a fourth edge.

The Skeptic has another question. Joining involves only two equalities, and two edges and the one that is filled in make a triangle, as in the fan just now. He asks whether a triangle would not be simpler than a square.

Ben agrees that for joining alone, a triangle would be enough. But in the equality we want to move, both ends move, so besides the bottom edge there are paths on the left and on the right. There were three known edges all along, and joining is the special case in which one of them happens not to move. Besides, two sliders that each go from $$0$$ to $$1$$ naturally form a square. With one more slider we get a cube, filling an edge becomes filling a face, and the statement of the rule does not change. If we start with a triangle and add a slider, we get a prism. It is no longer the same kind of shape, and has to be cut up before we can continue (Figure 8).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/8.png" alt="Figure 8: Adding a slider" loading="lazy">
  <figcaption>Figure 8: Adding a slider</figcaption>
</figure>

The system of rules that the friends are building later came to be called **cubical type theory**.

## How to compute the fourth edge

The Skeptic accepts this reason, but he has not forgotten the lesson of last time. The rule for $$\mathsf{ua}$$ was also a new rule that only said that a certain proof exists, and as a result the machine stopped. Now another such rule has been added, and he wants to know whether the Clerk knows how to compute the fourth edge.

The Clerk says honestly that he does not. The book says only that there is one. It does not say how to find it.

In that case, says Ada, they will write it themselves. The method is the same as before: look at the structure of the type, and reduce a complicated filling to simpler ones, until the answer can be seen directly. Then they should begin with the simplest, says the Skeptic, and take them one at a time. He draws three edges and puts a question mark where the fourth is missing. When the friends have filled it in, it will be drawn as a solid red line.

First he draws one whose corners are all elements of the **square** type. The top left corner is red, but he refuses to say what the colors of the other corners are. Ben says that it does not matter. Each edge is a proof that its two ends are equal, and red is equal only to red. Going along the three edges, the bottom left, bottom right and top right corners must all be red. Both ends of the fourth edge are red, so what we need is a proof that red is equal to red, and that is $$\mathsf{refl}$$.

The Skeptic does not believe that a color cannot change. He builds an edge himself, saying that it is red when the slider is at $$0$$ and blue when it is at $$1$$. The Clerk sends it back:

```
error: Cannot split on argument of non-datatype I
```

The Clerk explains that the slider cannot be divided into cases. We cannot say that one thing happens at this end and another at that end. So a color cannot change partway as the slider is pushed, and **the two ends of an edge must have the same color** (Figure 9, top).

Next, the Skeptic draws one whose corners are **natural numbers**. Every corner is $$2$$, which is $$0$$ with two beads in front of it. Ben says that we take one bead off each corner, and then another, until every corner is $$0$$. The fourth edge can then simply stay at $$0$$. After that we put the beads back one by one (Figure 9, bottom right).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/9.png" alt="Figure 9: Filling for squares and natural numbers" loading="lazy">
  <figcaption>Figure 9: Filling for squares and natural numbers</figcaption>
</figure>

The Skeptic goes on to a pair, then a machine, and finally a proof of an equality, and the friends answer each in turn. In every case the method is to reduce the problem to something simpler. A pair can be split into its two parts, and each part filled separately. A machine cannot be taken apart, but we can put an input into it and fill the edge between the results. A proof of an equality is already a line, and when a line moves it sweeps out a face, so filling an edge becomes filling a face. The rule is the same as before with one more slider. Each reduction leads to a simpler type, so the process always comes to an end. The figures and details for these cases are in the appendix.

## Two question marks left

Cleo cannot help asking why they have spent so long filling in edges, when they were supposed to be building a transporter.

Ada draws a picture of the whole thing (Figure 10). What they want to understand has always been **how the transporter works**. The old transporter only looked at whether the proof was $$\mathsf{refl}$$. The new one looks at the structure of the type, and each kind of type specifies how it is to be moved. Only equality is special, because moving it requires filling, so each kind of type also specifies how it is to be filled. The whole machine therefore has two layers, with transport above and filling below. In the past, to define a type, we only had to say what its elements are. Now we also have to say how to move things along it and how to fill edges in it. As long as every type explains these things clearly, the machine will never stop halfway.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/10.png" alt="Figure 10: The transporter as a whole" loading="lazy">
  <figcaption>Figure 10: The transporter as a whole</figcaption>
</figure>

The Skeptic points at the picture and says that there is still a question mark in each layer. The one in the upper layer is $$\mathsf{ua}(e)$$. The one in the lower layer has only just occurred to him. So far, the corners have always held **elements** of some type, such as red, $$2$$, a machine or a proof. But the two ends of an equality can also be **types themselves**, as in $$\square=\triangle$$. His second test has to go from $$\square$$ to $$\triangle$$ and then from $$\triangle$$ back to $$\square$$. When these two paths are joined, all four corners hold types (Figure 11).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/11.png" alt="Figure 11: The corners change from elements to types" loading="lazy">
  <figcaption>Figure 11: The corners change from elements to types</figcaption>
</figure>

Cleo says that in that case they can fill in an edge just as before. The Skeptic asks her to consider this. When the corners hold numbers, pushing the slider to the middle of the fourth edge gives a number. Now the corners hold types, so in the middle, there should also be a type. He wants to know what type it is, what its elements are, and how things are moved along it.

Cleo has no answer.

## The fourth edge is a type

Ada first draws the general situation (Figure 12, middle), in which $$A$$, $$B$$ and $$C$$ are all types. The bottom edge is $$p:A=B$$, the right edge is $$q:B=C$$, and the left edge stays fixed at $$A$$. The fourth edge should be $$A=C$$, that is, a type which is $$A$$ at $$0$$ and $$C$$ at $$1$$.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/12.png" alt="Figure 12: From filling to ua" loading="lazy">
  <figcaption>Figure 12: From filling to ua</figcaption>
</figure>

She suggests answering the question about moving first, because a method is already at hand. To get from $$A$$ to $$C$$, there is no need to go along the fourth edge itself. We can go around: down the left edge, along the bottom, and up the right edge. They are connected end to end, they arrive at the same place $$C$$, and the machine already knows how to handle all three.

At this point something occurs to Cleo. On the way around, she says, the left and right edges are used for only one thing, which is to convert elements from one end to the other. In that case, they do not have to be proofs of equalities. **A pair of conversion functions will do just as well**, as long as it comes with a proof that going there and back changes nothing. And her $$e$$ is exactly such a pair of functions.

She replaces the three edges in the picture (Figure 12, right). On the left she puts $$e$$, going from $$\square$$ to $$\triangle$$. The bottom edge stays fixed at $$\triangle$$, and the right edge also stays fixed at $$\triangle$$. The fourth edge that is filled in then has the square at one end and the triangle at the other, and this is exactly the $$\mathsf{ua}(e)$$ that she has wanted all along.

The Skeptic can finally ask the question that interests him most: **in the middle, is it a square or a triangle?**

Cleo redraws the picture. She treats the bottom edge as a **backing**, and the left and right edges as things attached to its two ends (Figure 13, top). The backing is a triangle from one end to the other. At the $$0$$ end a square is attached, and $$e$$ says which triangle on the backing each square corresponds to. At the $$1$$ end the triangle itself is attached, and the correspondence is to stay fixed. When the slider is pushed to an end, what we see is the type attached there, so it is $$\square$$ at $$0$$ and $$\triangle$$ at $$1$$. When the slider is in the middle, it is neither a square nor a triangle, but a new kind of type, called a **glue type**.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/13.png" alt="Figure 13: A glue type, and moving along it" loading="lazy">
  <figcaption>Figure 13: A glue type, and moving along it</figcaption>
</figure>

The Clerk reminds her that to define a new type, she has to say what its elements are. Cleo says that an element has two parts. One is a triangle on the backing. The other is an agreement about what should be handed over at each end if the slider is pushed there, and what is handed over must correspond to the triangle on the backing. For example, a red triangle on the backing, with the agreement to hand over a red square at $$0$$ and a red triangle at $$1$$, is one element. The Clerk checks this item by item and writes it into his book.

The Skeptic still wants to see it for himself. He places a red square at the $$0$$ end and asks Cleo to move it to $$1$$ (Figure 13, bottom):

1. Go down the left edge, using $$e$$ to find the corresponding element on the backing, which is a red triangle.
2. Go along the bottom. The backing does not vary with the slider, so the red triangle reaches the other end unchanged.
3. Go up the right edge. The correspondence there is to stay fixed, so the result is the red triangle.

Altogether, this is exactly one conversion by $$e$$. In the other direction, from $$1$$ back to $$0$$, the last step goes from the backing up to the square, and for that we use the function in $$e$$ that converts back.

Cleo looks at it for a long time. Then she says, delighted, that this is just her very first patch: when it meets $$\mathsf{ua}(e)$$, it converts with $$e$$. The result is the same, says Ada, but now they know where it comes from. Before, they only said that there is a proof called $$\mathsf{ua}(e)$$, and never said what it is, so naturally the transporter did not know where to begin. Now they know that it is an edge filled in by means of $$e$$, and the machine can work out what to do without any patch.

## The machine runs

Both question marks in the picture now have answers. When the corners hold types, what is filled in is a type like the glue type, and to move things along it, we go around by the other three edges. The Clerk writes these into his book, and the Skeptic brings out the two tests that he prepared long ago.

The first test is joining squares. The type of Cleo's original joining machine is

$$\mathsf{Row}_\triangle\to\mathsf{Row}_\triangle\to\mathsf{Row}_\triangle,$$

that is, it takes in two rows of triangles and sends out one row of triangles (leaving out the numbers, to keep things simple). Replace every triangle in it by $$\mathsf{ua}(e)$$, with the slider pushed the other way, and we get a type that goes from triangles to squares. Cleo puts her joining machine into the transporter, and what comes out should be a machine that joins squares.

The Skeptic puts in the same things as last time, two red squares on one side and a blue square on the other. Last time, this is where the machine stopped. Everyone watches the Clerk as he computes, step by step (Figure 14):

1. The type is a machine, so first move the two incoming rows backward.
2. In each row, $$e$$ turns every square into a triangle of the same color.
3. Run the original joining machine, which gives three triangles: red, red and blue.
4. The result is again a row, so move each one across, and the triangles become squares.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/14.png" alt="Figure 14: How the joining machine runs" loading="lazy">
  <figcaption>Figure 14: How the joining machine runs</figcaption>
</figure>

The machine sends out three squares, red, red and blue, without stopping. The real clerk, Agda, agrees. The proof of the following equality is just a `refl`, because the Clerk can compute the left side by himself:

```
moved (red ∷ red ∷ []) (blue ∷ []) ≡ red ∷ red ∷ blue ∷ []
```

The second test is going there and back. The Skeptic joins $$\mathsf{ua}(e)$$ to the reverse of $$\mathsf{ua}(e')$$, which gives a proof of $$\square=\square$$, and sends a red square along it. This path was made by filling, so the Clerk computes by going around the other three edges. In Figure 15, the four corners are four types, each containing a red and a blue element, and what travels along the edges are elements of these types. The red square first goes along the left edge, which stays fixed, so it is still a red square. Then it goes along the bottom, where $$\mathsf{ua}(e)$$ turns it into a red triangle. Finally it goes along the right edge, where the reverse of $$\mathsf{ua}(e')$$ turns the red triangle into a blue square.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/15.png" alt="Figure 15: A red square goes there and back" loading="lazy">
  <figcaption>Figure 15: A red square goes there and back</figcaption>
</figure>

The Clerk announces the result, and it is blue.

The Skeptic seizes on this at once. When they were filling edges, he says, the friends themselves told him that red is equal only to red. Now red has gone out and come back as blue, and for him, this is a contradiction.

Cleo asks him to look at the picture again. The edges in it connect types. What they say is that $$\square$$ is equal to $$\square$$, not that red is equal to blue. When we go all the way around, the type returns to $$\square$$, but its two elements have changed places. Red has become blue, and blue has become red. The Skeptic studies the two crossed lines carefully, and says no more about it.

## The band really shrinks

Both tests have been passed, but the Skeptic still has a doubt. Many of last time's proofs used path induction: to prove something for every $$y$$ and every $$p:x=y$$, it is enough to prove it for $$\mathsf{refl}$$. Now proofs have become sliders, and the transporter has been replaced as well. If this rule can no longer be used, all of last time's results are lost.

Ben thinks of the band, with one end pinned at $$x$$ and the other free to move. When the free end slides back along it, the band shrinks to $$\mathsf{refl}$$. Now that a proof really has become a path, perhaps "sliding back" can be written as an expression too.

He needs an operation on two sliders. $$i\wedge j$$ stands for whichever of $$i$$ and $$j$$ is closer to $$0$$. So if either of them is $$0$$, the result is $$0$$, and if one of them is $$1$$, the result is the other. Then he writes down

$$p(i\wedge j).$$

The Skeptic asks what this expression has to do with the band. Ben asks him to hold $$j$$ at some position, push only $$i$$, and see what kind of band this gives (Figure 16, left):

- It starts at $$p(0\wedge j)$$, which is $$p(0)$$, so the start is always $$x$$. This end is pinned.
- It ends at $$p(1\wedge j)$$, which is $$p(j)$$, so the end moves with $$j$$.
- When $$j$$ is $$0$$, the result is $$x$$ wherever $$i$$ is. The band has shrunk to $$\mathsf{refl}$$.
- When $$j$$ is $$1$$, the result is $$p(i)$$. The band is fully extended, and it is exactly $$p$$.

So as $$j$$ is pushed, we see the band extend little by little from $$\mathsf{refl}$$ to $$p$$. The picture that only helped us to think last time has become an expression that the Clerk can check.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/16.png" alt="Figure 16: The band shrinking" loading="lazy">
  <figcaption>Figure 16: The band shrinking</figcaption>
</figure>

With this, path induction no longer needs a rule of its own. Suppose we know that something is true for $$\mathsf{refl}$$ and want to know whether it is true for $$p$$. We only have to move it along $$j$$. The band extends from $$\mathsf{refl}$$ to $$p$$, and the conclusion is carried with it from one end to the other. Ben is relieved. Last time's proofs can still be used.

He also remembers his mistake from last time and cannot resist trying it once more, with both ends of the band fixed at $$x$$. The Clerk pushes $$i$$ to $$1$$ and gets $$p(j)$$, but Ben requires it to be $$x$$, so it is sent back again:

```
error: x != p (i1 ∧ j) of type A
```

This time, though, everyone can see the reason (Figure 16, right). For the band to shrink, its end has to pass through every position $$p(j)$$. Pinning the end means not allowing the band to shrink.

## A small price

The Skeptic is not willing to give in so easily. He examines the whole machine once more from beginning to end, and at last, he finds something that has changed.

When the old transporter met $$\mathsf{refl}$$, it sent everything out unchanged, and the Clerk could see this for himself. The Skeptic asks the Clerk whether he can still see it with the new machine. The Clerk says that it depends on the type. If the type is the square or the natural numbers, he knows that it does not vary with the slider, and he still sends everything out unchanged. But if the type is itself a variable $$A$$, he does not know its structure, so he does not know which rule to use, and the move stops there again.

The Skeptic asks whether this is a step backward. Ada admits that there is a small price to pay. $$A$$ does not vary with the slider, and it can still be **proved** that the result of the move is equal to what was put in. But the Clerk can no longer **see** this for himself as he used to. The old machine recognized only $$\mathsf{refl}$$, so it handled $$\mathsf{refl}$$ quickly and well, and was helpless with any other proof. The new machine can handle every proof, but it no longer treats $$\mathsf{refl}$$ specially. Fortunately, as long as the types are specific and the blocks are real blocks, the machine always computes a result, and that is what the claim asked for.

The Skeptic looks at the claim once more and closes his notebook. He agrees that this machine really has been built.

## Closing

Looking back, what got the machine running again was not some special part made for $$\mathsf{ua}(e)$$. It was a new answer to the old question of what a proof of an equality is. The answer last time was that it is $$\mathsf{refl}$$, or something else with a label on it. The answer this time is that it is a path with a slider. Since it is called equality, these paths must be able to be joined, and this led to filling. Applying filling to types led to glue types, and $$\mathsf{ua}(e)$$ is one of them. Each of these says clearly what it is, so the Clerk can compute with all of them.

Seen in this way, the transporter works because we have specified, for every kind of type, how things are moved along it. The transporter itself is **generic**. It does not know how a row or a machine should be moved. The types supply these methods themselves, like plug-ins, and each box in Figure 10 is one of these plug-ins.

When it moves something, the machine looks only at the outermost layer of the type, finds the corresponding plug-in, and does what it says. The plug-in divides the task into a few simpler moves and hands them back to the transporter, which looks at their outermost layer in turn, and so on, one layer at a time. Suppose that what has to be moved is a row of machines. The outermost layer is "a row", and its plug-in says to move each member separately. Take out one of them, and the outermost layer is now "a machine", so another plug-in is used, which goes in backward and comes out forward. Earlier we said that the transporter stops when it meets a completely unknown type. The reason is the same. It cannot see what the outermost layer is, so it does not know which plug-in to use.

So transport is not so much a feature of the machine as a **property of types**. Like the question of what the elements are, it is something that should be explained when a type is defined.

As everyone is leaving, the Skeptic calls the friends back. All this has made him think of a new question. Until now, they have always started with a type and then looked for a suitable way of moving things along it. Since it is the types that supply the methods of transport, could they do it the other way around, and **define a new type of their own, choosing how things are moved along it**?

Things are always moved along equalities, and the proofs of equalities are paths. So to specify a new way of moving, the definition of a type would have to contain not only elements but also paths. Imagine, for example, a type with only one element, and a path that starts from this element and comes back to it. We could decide that each time a square goes around this path, red and blue change places. Or we could decide that each time an integer goes around it, the integer increases by one. Any choice will do, as long as going around the other way undoes it. What shape would such a type have? And is going around this path once the same as standing still?

The Clerk looks through his rules and finds no answer. That is the next story.

## Appendix: filling for pairs, machines and equalities

The article explained how to fill edges for colors and natural numbers. Here are the remaining cases, together with the questions that the Skeptic raised at the time.

About natural numbers, the Skeptic asked whether some corners might run out of beads while others still have some. Ada said that this cannot happen. $$0$$ is not equal to a number with a bead in front of it, so there is no edge that could connect them.

A **pair** is easier. Split it into its two parts, fill an edge for each, and combine them into a pair again. This is the fourth edge (Figure 17, top).

So the Skeptic brought out **machines**, one at each of the four corners. A machine is not like beads, he said. It cannot be taken apart. Ben said that this does not matter, because we can put something in and look at the results. Give the same input $$a$$ to the three edges, and we get three edges made of results, for which we fill in the fourth (Figure 17, bottom). This can be done for any input, and "take in $$a$$, and send out the filled result" is itself a machine. The Skeptic then remembered that this is the same method that was used to prove that the two adding machines are equal. It too exchanges the order of the slider and the input.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/17.png" alt="Figure 17: Filling for pairs and machines" loading="lazy">
  <figcaption>Figure 17: Filling for pairs and machines</figcaption>
</figure>

The Skeptic thought for a while, and brought out what he considered the hardest case, where the corners hold proofs of **equalities**. Now every corner is a proof of $$x=y$$, a line going from $$x$$ to $$y$$ and no longer a point, and he wanted to know how such a square could even be drawn.

Ben said that each corner simply holds a band, and an edge is the face swept out as the band moves (Figure 18). So the three edges are three faces, on the left, on the bottom and on the right. Moreover, every band starts at $$x$$ and ends at $$y$$, so the whole front face is $$x$$ and the whole back face is $$y$$, and these two faces are known as well. Five of the six faces of the cube are already there. Only the top is missing, and when it is filled in, we have the fourth edge.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-2/18.png" alt="Figure 18: Filling for equalities becomes filling a face" loading="lazy">
  <figcaption>Figure 18: Filling for equalities becomes filling a face</figcaption>
</figure>

The Skeptic asked at once how a face is filled, then. Ada said that the rule is the same as for an edge, with one more slider. And the problem has moved from the type $$x=y$$ back to the type that $$x$$ and $$y$$ belong to, which is a simpler type. The Skeptic remembered the triangle that he had suggested, and admitted that the square was a good choice. With triangles, they would now have had to cut up a prism before going on.

## Notes

- The place where the slider lives is called the **interval**. It is not an ordinary type, and it cannot be divided into cases, so we cannot say "if $$i$$ is $$0$$ do this, otherwise do that". This guarantees that the two ends are always connected.
- In Agda, $$\bar i$$ and $$i\wedge j$$ are written `~ i` and `i ∧ j`. There is also $$i\vee j$$, which stands for whichever is closer to $$1$$.
- A "row" in this article means a row of any length. If the number of blocks is also written into the type, as in the previous article, the computation has a few more steps, but the idea is the same.
- The general form of filling is not limited to a square with one edge missing. It can also be a cube with one face missing, or a shape with even more sliders, as long as what is missing is the lid and the other faces fit together.
- When the corners hold types, these types belong to a larger type called a **universe**, whose elements are types. So an equality between types is still an equality between two elements of the same type, and the filling rule applies to it as well.
- When the article moves an equality, it assumes that the type containing the two ends does not change. If this type varies with the slider too, all three edges must first be moved into the same type before filling.
- Equality can also be explained with triangles, tetrahedra and similar shapes, and the first model of the univalence axiom was built in this way. It showed that the axiom does not lead to a contradiction, but some steps of the argument could not be run directly as a program. Changing to cubes made possible the way of computing described in this article.
- Transport for the dependent product $$\prod$$ and the dependent sum $$\sum$$ is similar to transport for machines and pairs. The difference is that the later type varies with the earlier value, so the earlier value has to be moved first and used in moving the later one.
- For a glue type to work, $$e$$ has to be an equivalence. For the move from $$1$$ to $$0$$, the article explained only the simplest case, in which the backing does not vary and the right side is fixed. The general case also needs the proof that going there and back changes nothing, and filling.
- Under the rules of the previous article, function extensionality can be neither proved nor disproved, so it is often called the axiom of function extensionality. The example of the two sorting programs assumes that both have been written as machines in type theory, and that their results have been proved equal for every list of numbers.
- In cubical type theory the univalence axiom is no longer an axiom, but a theorem that can be proved.
- There is a remedy for the change described in "A small price". It is possible to define another equality type for which the Clerk can again see for himself what happens when moving along $$\mathsf{refl}$$, and this type is equivalent to the equality type in the article.
- Cubical type theory was proposed by Cyril Cohen, Thierry Coquand, Simon Huber and Anders Mörtberg, and was later added to Agda. Wherever this article says that the Clerk can compute something, it has been checked in Cubical Agda, and the proof is just a `refl`. The examples that the Clerk sends back are also real results.

## References

- Cyril Cohen, Thierry Coquand, Simon Huber, Anders Mörtberg, *Cubical Type Theory: a constructive interpretation of the univalence axiom*, 2016: <https://arxiv.org/abs/1611.02108>
- Andrea Vezzosi, Anders Mörtberg, Andreas Abel, *Cubical Agda: A Dependently Typed Programming Language with Univalence and Higher Inductive Types*, 2019: <https://www.cse.chalmers.se/~abela/icfp19.pdf>
- The Cubical Agda standard library: <https://github.com/agda/cubical>
