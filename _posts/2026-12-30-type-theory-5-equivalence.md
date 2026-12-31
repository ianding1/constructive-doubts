---
layout: post
title: "Homotopy Type Theory, Part 5: Equivalence and Coherence"
subtitle: "Is it enough that every trip there and back ends where it started?"
description: "Why a pair of functions that undo each other is not enough to define an equivalence, and how a coherence condition turns the definition into a mere proposition."
date: 2026-12-30 12:00:00 -0800
tags: [mathematics]
featured: true
series: type-theory
part: 5
short_title: "Equivalence and Coherence"
---
*This is the sequel to [Part 1, on proofs of equality and the univalence axiom]({% post_url 2026-12-25-type-theory-1-equality-and-univalence %}), [Part 2, on cubical type theory]({% post_url 2026-12-25-type-theory-2-cubical-type-theory %}), [Part 3, on the circle]({% post_url 2026-12-25-type-theory-3-the-circle %}) and [Part 4, on mere propositions]({% post_url 2026-12-29-type-theory-4-mere-propositions %}).*

A museum is preparing an exhibition about the circle, and it has asked the friends for metal arcs of many different angles. The friends do not want to bend them all by hand, and so they have ordered a machine. It has a dial with a pointer, which stands at the top, at $$\mathsf{base}$$. When the pointer is turned to some position, the machine bends a piece of metal along the way that the pointer has gone. After a quarter turn, for example, an arc of 90 degrees comes out.

Today, a letter from the workshop has arrived. It says that the machine has been delivered to the Clerk's office, and that the workshop is very sorry, because it is the wrong one. It bends metal in the same way, but it was not built for a circle.

<!--more-->

## A circle and a lollipop

The circle has one point, $$\mathsf{base}$$, and one path, $$\mathsf{loop}$$, which leads from $$\mathsf{base}$$ back to $$\mathsf{base}$$. The machine was built for another shape, which has two points, $$N$$ and $$S$$. There is a path $$\ell$$, which leads from $$S$$ back to $$S$$, and there is another path $$t$$, which leads from $$N$$ to $$S$$ (Figure 1). It looks like a lollipop, and $$t$$ is its stick. The type of the positions on it is written $$\mathsf{Lollipop}$$, and the type of the positions on the circle is written $$\bigcirc$$, as before.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-5/1.png" alt="Figure 1: The circle, the lollipop, and the machines f and g" loading="lazy">
  <figcaption>Figure 1: The circle, the lollipop, and the machines f and g</figcaption>
</figure>

The machine begins every piece of metal at $$N$$, at the end of the stick, and so all the arcs would have a straight piece at the beginning. Ben wants to send it back. A lollipop is not a circle, he says. Ada thinks that the stick does not matter, because it can be made shorter and shorter until it disappears, and then a circle is left. So they do not need another machine, they only have to hide the stick. People use an **adapter** when a plug does not fit into a socket, and in the same way, they can put an adapter around the machine.

Cleo designs it at once. For the way in, she needs a machine $$f:\bigcirc\to\mathsf{Lollipop}$$, which turns a position on the circle into a position on the lollipop. It sends $$\mathsf{base}$$ to $$S$$ and $$\mathsf{loop}(i)$$ to $$\ell(i)$$. For the way out, she needs a machine $$g:\mathsf{Lollipop}\to\bigcirc$$, which turns a position on the lollipop into a position on the circle. It sends $$S$$ to $$\mathsf{base}$$ and $$\ell(i)$$ to $$\mathsf{loop}(i)$$, and it sends $$N$$ and the whole stick to $$\mathsf{base}$$ as well. If the pointer goes from $$\mathsf{base}$$ to a position $$x$$, the machine bends a piece of metal that leads from $$N$$ along the stick to $$S$$ and then to $$f(x)$$. When it is brought out through $$g$$, the stick disappears, and what is left should be the arc that was ordered (Figure 2). The way of the pointer and the arc are both paths from $$\mathsf{base}$$ to $$x$$, and so the machine with its adapter has the type $$(\mathsf{base}=x)\to(\mathsf{base}=x)$$ for every $$x$$.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-5/2.png" alt="Figure 2: The machine with its adapter" loading="lazy">
  <figcaption>Figure 2: The machine with its adapter</figcaption>
</figure>

Somebody has to go to the office and build the adapter, and the friends have no time today. The Skeptic says that he would be glad to help.

The friends know him. Whenever the Skeptic is glad to help, he has already found a way to amuse himself at their expense. So this time, they write down exactly what the adapter has to do, and nobody may use it before the Clerk has checked it:

> The way in is $$f$$, and the way out is $$g$$.
>
> **The outer trip.** A trip that starts outside, at a position $$x$$ on the circle, goes in and comes out again, ends at $$x$$: $$g(f(x))=x$$.
>
> **The inner trip.** A trip that starts inside, at a position $$y$$ on the lollipop, goes out and comes in again, ends at $$y$$: $$f(g(y))=y$$.

This is the usual requirement when two kinds of things should count as the same. There is a way from each kind to the other, and every trip there and back ends where it started. In most of mathematics, nothing more is needed to call them equivalent.

Ben has a doubt about the inner trip. The machine $$f$$ never sends anything to $$N$$. If the trip starts at $$N$$, it goes out and comes in again at $$S$$. Ada says that this would be a problem if the two shapes were only sets of points, because then the lollipop would have more of them. But here, two positions are equal if there is a path between them, and $$N$$ is equal to $$S$$ along the stick. So the points of the two shapes do not have to match. What has to match is which positions are connected, and how many different paths there are between them. The stick does not change this.

For both trips, the Skeptic has to give a proof to the Clerk, and the two proofs must have these types:

$$\begin{aligned}\text{outer trip:}\quad&(x:\bigcirc)\to(g(f(x))=x)\\\text{inner trip:}\quad&(y:\mathsf{Lollipop})\to(f(g(y))=y)\end{aligned}$$

He also has to build the adapter as these proofs say. Now Ben is satisfied. He does not see anything in this specification that the Skeptic could do in a different way.

## An arc of 90 degrees

In the evening, the adapter is ready, and the Clerk has put his stamp on it. Ben turns the pointer by 90 degrees. The machine makes some noise, and then a piece of metal falls into his hand.

It is a spring (Figure 3).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-5/3.png" alt="Figure 3: What Ben has ordered, and what the machine has made" loading="lazy">
  <figcaption>Figure 3: What Ben has ordered, and what the machine has made</figcaption>
</figure>

Cleo takes a protractor. The spring begins at $$\mathsf{base}$$, and it ends at 90 degrees, exactly as they have ordered it. But on the way, it goes around the whole circle three times. Ben tries it again with 30 degrees and with 180 degrees. Now they have three springs, and all the angles are correct.

Ben is sure that the machine is broken. He takes off the adapter and tries out the machine alone, and it bends a perfect arc, although with a stick. So the Skeptic must have built something else, he says, and he tries out $$f$$ and $$g$$ with many angles. But they are built as Cleo has designed them, and every position that goes in and comes out again is the same as before.

So they complain to the Clerk. The Clerk opens the file. The specification asks for $$f$$ and $$g$$, and here they are. It asks for a proof for each of the two trips, and here are two proofs. He has checked them line by line, and there is no mistake in them.

## Two ways to be back

Cleo wants to see the proofs, and not only the stamps. For the inner trip, the Skeptic has done what she would have done herself. If the trip starts at $$S$$, it comes back to $$S$$, and nothing has to be moved. If it starts at $$N$$, it comes back to $$S$$ too, and from there, his path goes along the stick to $$N$$.

The proof for the outer trip is a machine that receives a position $$x$$ and sends out a proof of $$g(f(x))=x$$. She puts in $$\mathsf{base}$$. The machine $$f$$ sends $$\mathsf{base}$$ to $$S$$, and $$g$$ sends $$S$$ to $$\mathsf{base}$$, so what comes out should be a proof of

$$\mathsf{base}=\mathsf{base}.$$

She has expected $$\mathsf{refl}$$, but the machine sends out $$\mathsf{loop}^3$$, which goes around three times.

"You asked me for a proof of coming back," says the Skeptic. "It was you who forgot to say how." His path leaves the position $$x$$, goes around the circle three times, and then it is at $$x$$ again. The adapter does what the proof says. When an arc comes out, its end is moved along this path, and so the arc becomes a spring.

Ben does not accept this. If $$g(f(x))$$ is $$x$$, then it is $$x$$, he says, and there is nothing left to choose. Ada reminds him of the stick. An equality is a path, and the specification says that there must be a path from $$g(f(x))$$ to $$x$$, but it does not say which one (Figure 4). The path can stay at the same place, and it can go around the circle any number of times, in both directions. Ben has only compared the positions, and they are the same in all these cases.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-5/4.png" alt="Figure 4: Two proofs of being back at x, and what the machine makes with them" loading="lazy">
  <figcaption>Figure 4: Two proofs of being back at x, and what the machine makes with them</figcaption>
</figure>

## One question, two answers

Ben wants to add to the specification that nobody is allowed to go around. The Clerk looks for "going around" in his book and does not find it. This is a specification for adapters between any two types, he says, and he can only check what can be written down for all of them.

Ada has put the two proofs next to each other. On the outer trip, the Skeptic goes around, and on the inner trip, he never does. She gives names to the two paths:

$$\eta(x):g(f(x))=x\qquad\varepsilon(y):f(g(y))=y$$

She wants to compare them, but $$\eta(x)$$ lies on the circle and $$\varepsilon(y)$$ on the lollipop. So she sends $$\eta(x)$$ through $$f$$. The result is a path on the lollipop, $$f(\eta(x))$$, and it leads from $$f(g(f(x)))$$ to $$f(x)$$. Then she begins the inner trip at the position $$f(x)$$, and the path $$\varepsilon(f(x))$$ also leads from $$f(g(f(x)))$$ to $$f(x)$$ (Figure 5, top).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-5/5.png" alt="Figure 5: The outer trip and the inner trip both give a path between the same two positions" loading="lazy">
  <figcaption>Figure 5: The outer trip and the inner trip both give a path between the same two positions</figcaption>
</figure>

This is the same question, says Ada. The specification asks it twice, and the Skeptic has given two different answers. One of them goes around the lollipop three times, and the other one stands still, because $$f(x)$$ is never on the stick (Figure 5, bottom).

Cleo wants to know what this has to do with the spring, and she opens the adapter (Figure 6). Inside the machine, every piece of metal begins at $$N$$. From the outside, this is the position $$g(N)$$, which is $$\mathsf{base}$$. The pointer starts there, but when its way is sent through $$f$$, it begins at $$f(g(N))$$, and this is $$S$$. So on the way in, the adapter has to move the beginning from $$f(g(N))$$ to $$N$$, and it does this along the path of the inner trip, $$\varepsilon(N)$$, which lies on the lollipop. On the way out, it moves the end of the arc from $$g(f(x))$$ to $$x$$, along the path of the outer trip, $$\eta(x)$$, which lies on the circle.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-5/6.png" alt="Figure 6: What happens inside the Skeptic's adapter" loading="lazy">
  <figcaption>Figure 6: What happens inside the Skeptic's adapter</figcaption>
</figure>

What is added at one end of the arc has to be taken away at the other, says Cleo. But the Skeptic goes around three times at the end, and at the beginning, he only goes along the stick. The stick disappears on the way out, and the three turns remain.

This means that the friends do not have to forbid going around. They only have to require that the two answers agree, and they add this to the specification:

> **Coherence.** The two trips agree: if the path of the outer trip from $$x$$ is sent through $$f$$, the result is equal to the path of the inner trip from $$f(x)$$: $$f(\eta(x))=\varepsilon(f(x))$$.

There is nothing about circles in it, and the Clerk copies it into his book.

## The Skeptic tries again

The Clerk takes back his stamp, because the two trips do not agree. The Skeptic reads the new line. It does not say that he has to stand still, and so he leaves the outer trip as it is and goes around three times on the inner trip as well. Now the two trips agree, and the Clerk has to give him the stamp.

Ben has seen the proofs, and he is sure that he will get another spring. He turns the pointer by 90 degrees. The machine makes some noise, and an arc of 90 degrees falls into his hand.

Cleo looks into the machine. On the way in, the inner trip has turned the beginning of the arc back three times. So what the machine has bent is in fact a spring with a stick, but it is wound in the other direction. On the way out, the outer trip has turned the end of it forward three times, and nothing has remained (Figure 7).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-5/7.png" alt="Figure 7: What the adapter does at the two ends of an arc" loading="lazy">
  <figcaption>Figure 7: What the adapter does at the two ends of an arc</figcaption>
</figure>

The Skeptic tries it with five turns and then with a hundred, and he always gets the same arc. Cleo can prove that it must be like this, and she does not need the circle for it. For any two types and any adapter that satisfies the new specification, every path comes out as it went in. (The proof is in the appendix.)

## Closing

The Clerk writes a new definition into his book. For any two types $$A$$ and $$B$$, a machine $$f:A\to B$$ is called an **equivalence** if there are a machine $$g$$, proofs for both trips and a proof that they agree. All of this together is an element of a single type:

$$\begin{aligned}&(g:B\to A)\\&\times\;(\eta:(x:A)\to(g(f(x))=x))\\&\times\;(\varepsilon:(y:B)\to(f(g(y))=y))\\&\times\;((x:A)\to(f(\eta(x))=\varepsilon(f(x))))\end{aligned}$$

Ada tells him what she likes about this definition. Suppose that two people receive the same machine $$f$$, and each of them finds the rest. They may write down very different things, one of them with three turns and the other one with none, but there is always a path from one result to the other. So the type that the Clerk has written down, "$$f$$ is an equivalence", is a mere proposition.

Ben has never understood why anybody should want to have such a type. In a mere proposition, there is nothing to discover, and he finds it the most boring type in the whole archive. But this is what they needed today, says Ada. They only wanted to know that the adapter works. When a statement is a mere proposition, they may give it to anybody, even to the Skeptic, and whatever proof he brings back, nothing that depends on it will be different.

The Skeptic has read the definition once more. The two trips are compared on the lollipop, he says, after the outer one has been sent through $$f$$. They could also be compared on the circle, if the inner one is sent through $$g$$:

$$g(\varepsilon(y))=\eta(g(y))$$

"Why has nobody asked for that?"

Ben looks at Cleo, and Cleo looks at Ada, but none of them has an answer.

"If you want to have it in the definition," says the Clerk, "you have to prove that '$$f$$ is an equivalence' is still a mere proposition." He puts an empty sheet of paper on the table.

It is almost midnight, and the museum is still waiting for its arcs. Ben turns the pointer, Cleo measures the angles, and Ada puts the arcs into a box, from the smallest to the largest. When they carry the box out, the Skeptic is still sitting at the table and writing. He has put one of the springs on the paper to hold it down. The Clerk closes his book and turns off all the lamps except the one on the table.

## Appendix: why every arc comes out as it went in

As before, $$\eta(x)$$ is the path of the outer trip, from $$g(f(x))$$ to $$x$$, and $$\varepsilon(y)$$ is the path of the inner trip, from $$f(g(y))$$ to $$y$$. If the pointer goes along a path $$p$$ from $$g(N)$$ to $$x$$, the adapter does the following:

1. It sends $$p$$ through $$f$$. The result leads from $$f(g(N))$$ to $$f(x)$$.
2. It goes backwards along $$\varepsilon(N)$$ first, so that the path begins at $$N$$. Now it leads from $$N$$ to $$f(x)$$, and this is what the machine bends.
3. It sends this through $$g$$, and the result leads from $$g(N)$$ to $$g(f(x))$$.
4. It adds $$\eta(x)$$ at the end, so that the path ends at $$x$$.

We want to show that the result is equal to $$p$$. By path induction, we only have to check this if $$x$$ is $$g(N)$$ and $$p$$ is $$\mathsf{refl}$$. Then the adapter goes backwards along the path $$\varepsilon(N)$$ after it has been sent through $$g$$, and then forward along $$\eta(g(N))$$. This is equal to $$\mathsf{refl}$$ if these two paths are equal:

$$g(\varepsilon(N))=\eta(g(N))$$

This is the Skeptic's condition from the end of the story, for $$y=N$$, and it can be proved from the coherence condition.

On the circle, we can also see what happens without coherence. If the Skeptic goes around $$m$$ times on the outer trip and $$n$$ times on the inner trip, every arc comes out with $$m-n$$ additional turns.

## Appendix: the univalence axiom without coherence

In [Part 1, on proofs of equality and the univalence axiom]({% post_url 2026-12-25-type-theory-1-equality-and-univalence %}), the univalence axiom said that a pair of conversion functions gives an equality. The full axiom says more. It says that equalities of two types are the same as equivalences between them, so that every equivalence belongs to one equality, and every equality to one equivalence.

If we say this about pairs of machines with proofs for both trips, but without coherence, we get a contradiction. The simplest equality is $$\bigcirc=\bigcirc$$ with the proof $$\mathsf{refl}$$. It belongs to the pair in which both machines do nothing and nothing moves, and there, the two trips agree. By path induction, they agree for every pair that comes from an equality. But if both machines do nothing, and the proof for the outer trip goes around three times while the proof for the inner trip stands still, the two trips do not agree. So this pair does not come from any equality, although the axiom says that it does. This is why the axiom speaks of equivalences. The path $$\mathsf{ua}$$ is made from $$f$$ and a proof that $$f$$ is an equivalence. This proof is an element of a mere proposition, and so the result of moving something along $$\mathsf{ua}$$ depends only on $$f$$.

## Notes

- **The names.** Two machines with proofs for both trips are called a **quasi-inverse**. With coherence, they are called a **half adjoint equivalence**. The word "half" is there because the same thing could also be asked for from the other side.
- **The question about the second condition.** The Skeptic's condition is always true if the coherence condition is. But whoever adds it to the specification also has to give a proof of it, and this is a new choice. On the circle, there is only one such proof. In a type that has paths of a higher dimension, there can be several, just as there were several proofs for the outer trip on the circle. The Clerk's definition is for any two types, and so the proof that he has asked for does not exist. We could then add a third condition, which says that the first two agree, and it would be a mere proposition again. This never comes to an end, and we can stop after the first condition, after the third, after the fifth, and so on.
- **How many possibilities there are.** For the machine that does nothing on the circle, a quasi-inverse is the same as a path from $$x$$ to $$x$$ for every $$x$$. There is one for every number of turns, and so there are as many of them as there are integers.
- **Other definitions.** There are other ways to repair the specification. Instead of a single machine $$g$$, we can allow two, $$g$$ with $$g(f(x))=x$$ and $$h$$ with $$f(h(y))=y$$. Voevodsky did not ask for a machine back at all. In his definition, for every $$y$$, the type of all $$x$$ with a proof of $$f(x)=y$$ has exactly one element, up to a path. Both of these are mere propositions, and they are equivalent to the definition with coherence.
- **What was said in Part 1.** There was a note that the formal definition of an equivalence has one more condition, and that it makes no difference for squares and triangles. The condition is coherence. A square can be equal to itself in only one way, and so there is nothing to choose in the proofs, and the two trips always agree. For other types, a pair of machines without coherence still gives an equality. If the two trips do not agree, we keep one of the proofs and replace the other one by a proof that agrees with it.
- **Why the pointer has to be turned.** An arc from $$\mathsf{base}$$ to $$x$$ is a path, that is, an element of $$\mathsf{base}=x$$. It would be easier to give only the position $$x$$ to the machine, but according to the Skeptic's sheet from [Part 4, on mere propositions]({% post_url 2026-12-29-type-theory-4-mere-propositions %}), there is no machine that sends out a path from $$\mathsf{base}$$ to $$x$$ for every $$x$$. So the machine receives the way that the pointer has gone, which is itself a path, and makes the same path of metal.
- **For which types this happens.** If there is only one proof of $$x=x$$ for every $$x$$, as for squares and for numbers, nobody can do what the Skeptic has done. If there are several, it is possible, but not certain, because he has to choose a path for all $$x$$ at the same time. Take the type of all types that have exactly two elements. In each of them, the two elements can be exchanged, and this can be done in all of them at the same time. So the Skeptic would have a choice there. In a type with exactly three elements, there are even more ways to exchange them. But to do it in all these types at the same time, he would have to say which element goes where, and the elements have no names. So he can only leave everything as it is.
- **Checked by a computer.** The arguments about the adapter have been checked in Cubical Agda. With three turns on the outer trip and none on the inner trip, it computes three additional turns, and with three turns on both, it computes none. The proof in the first appendix works for any two types.

## References

- The Univalent Foundations Program, *Homotopy Type Theory: Univalent Foundations of Mathematics*, 2013, chapter 4: <https://homotopytypetheory.org/book/>
- Egbert Rijke, *Introduction to Homotopy Type Theory*, 2022: <https://arxiv.org/abs/2212.11082>
- The Cubical Agda standard library: <https://github.com/agda/cubical>
