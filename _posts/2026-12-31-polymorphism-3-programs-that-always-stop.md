---
layout: post
title: "Polymorphism, Part 3: Programs That Always Stop"
subtitle: "How can we know that a machine will stop before we start it?"
description: "Girard’s proof that every program with a type in System F stops, and why some programs that always stop cannot have such a type."
date: 2026-12-31 13:30:00 -0800
tags: [mathematics]
featured: true
series: polymorphism
part: 3
short_title: "Programs That Always Stop"
---
On Tuesday of last week, one of the machines in the town hall got stuck. A woman named Theresa had come in that morning because she and her brother, who have inherited sixty things from their parents, cannot agree on who should get what. Each of them had written down how much every item means to them, and the machine was supposed to work out a fair division. By closing time, there was still no result. Nobody dared to switch the machine off, since it might have finished in the next minute, and then the whole day would have been wasted. In the end, they carried it down to the cellar on a long cable, and it is still running there.

Since then, there has been a new rule: only machines with a label may stand in the hall. The label says what a machine takes in and what it gives back, which is called its **type**, and the Clerk writes it only after examining every part. This morning, he has also written a notice for the entrance: "Every machine in this hall will stop."

Before the notice goes up, the Skeptic reads it and asks the Clerk how many of the machines he has actually tried out, and on how many inputs. None, it turns out. The Clerk has only read their labels, but in all his years here, he has never seen a machine with a label run forever, and so he believes that it cannot happen. "On Monday of last week, you had never seen a machine get stuck," says the Skeptic, and he goes off to Cleo's workshop to build one with a label.

<!--more-->

## The Skeptic's machine

That afternoon, he comes back with a small machine that he calls $$S$$. It takes another machine $$x$$ and feeds $$x$$ to itself:

$$S(x)=x(x).$$

If $$S$$ is given $$S$$, it has to feed $$S$$ to $$S$$, which puts it right back where it started. He demonstrates this to the others, and the machine runs until Cleo pulls the plug.

The Clerk wants to know what label such a machine should have. At first, there does not seem to be one. If $$x$$ takes things of type $$A$$, then its own type is $$A\to B$$, so it can only be fed to itself if $$A$$ and $$A\to B$$ are the same type. But the Skeptic knows that some labels contain the sign $$\forall$$, which means "for every". A machine of type

$$\forall A.\;A\to A$$

takes a thing of any type $$A$$ and gives back a thing of the same type. [It has to work for every $$A$$, and it cannot find out what $$A$$ is]({% post_url 2026-12-31-polymorphism-1-parametricity %}). This means that $$A$$ can also be the type $$\forall A.\,A\to A$$ itself, and then the machine may be fed to itself after all. As long as $$S$$ only accepts machines of this kind, the Clerk has no objection, and he writes the label:

$$S:\;(\forall A.\,A\to A)\to(\forall A.\,A\to A).$$

The Skeptic is about to feed $$S$$ to $$S$$ again when the Clerk puts his hand over the opening. This machine accepts things of type $$\forall A.\,A\to A$$, and that is not what its own label says. Cleo looks for an input that is allowed, and she finds the machine $$\mathsf{id}$$, which gives everything back unchanged. $$S$$ feeds $$\mathsf{id}$$ to $$\mathsf{id}$$, out comes $$\mathsf{id}$$, and everything stops (Figure 1).

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-3/1.png" alt="Figure 1: If S receives itself, it never stops, but its label does not allow this. If it receives id, it stops" loading="lazy">
  <figcaption>Figure 1: If S receives itself, it never stops, but its label does not allow this. If it receives id, it stops</figcaption>
</figure>

The Clerk reaches for his notice, but the Skeptic is not finished. One machine has failed, and tomorrow he can build another. If the notice is meant to hold for every machine that will ever get a label, somebody has to prove it.

## How can we know which machines stop?

Ben thinks that this is easy. Machines are assembled from smaller parts, and if every part stops, the whole machine must stop too. But Cleo points at $$S$$. Switched on without an input, it has nothing to do and simply stands still. What they saw this afternoon was made of two such parts, $$S$$ and another $$S$$. Each of them stands still on its own, yet together they run forever. Knowing what a part does by itself is not enough to know what it does in combination with others.

There are infinitely many labels, far too many for Cleo to think about all at once. Her plan is to start with a small collection of machines that are certain to stop, and then to extend it one type at a time until it contains every machine with a label. She calls the machines in this collection **good**.

She starts with the type $$\mathbb N$$. A machine of this type takes no input, and it is good if it stops and shows a number. Next comes $$\mathbb N\to\mathbb N$$. Without an input, such a machine stands still, but so did $$S$$, and so Cleo also asks what happens once it gets one. The machine is good only if it shows a number for every number that it is given.

Larger types work the same way. Suppose she already knows which machines of types $$A$$ and $$B$$ are good. Then a machine of type $$A\to B$$ is good if it stands still without an input, and if it turns every good input into a good result. After $$\mathbb N\to\mathbb N$$, for example, she can move on to $$(\mathbb N\to\mathbb N)\to\mathbb N$$, since its inputs are the machines that she has just dealt with (Figure 2). And when a good machine is given a good input, the result is good by definition, so nothing can go wrong when good machines are put together.

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-3/2.png" alt="Figure 2: What it means to be good is explained for the small types first, and then for the larger ones" loading="lazy">
  <figcaption>Figure 2: What it means to be good is explained for the small types first, and then for the larger ones</figcaption>
</figure>

"And what about the machines for every $$A$$?" asks the Skeptic. Cleo would call a machine of type $$\forall A.\,A\to A$$ good if it is good for each $$A$$. She begins with the numbers, where it has to turn numbers into numbers, and then goes on to $$\mathbb N\to\mathbb N$$ and to other types. But sooner or later, she has to take $$\forall A.\,A\to A$$ itself. To know which inputs are good there, she would already need the very definition that she is trying to give (Figure 3).

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-3/3.png" alt="Figure 3: For the type with ∀, the explanation leads back to itself" loading="lazy">
  <figcaption>Figure 3: For the type with ∀, the explanation leads back to itself</figcaption>
</figure>

Nor can she leave this case out. It is exactly the one that the Clerk needed for the label of $$S$$.

## What does "for every type" mean?

"You keep asking which type $$A$$ is," says Ada. "The machine doesn't know." All it does is take something in and give back something of the same kind. If the good things of type $$A$$ were replaced by some other collection $$C$$ of machines, it would never notice, and it would still have to turn things from $$C$$ into things from $$C$$. She suggests that they do not speak about types at all, and take any collection.

Cleo worries that this goes too far. If somebody chooses a collection that contains the machine from the cellar, they can no longer prove that anything stops. So $$C$$ has to meet two conditions. The first is that every machine in $$C$$ stops. The second is needed because results do not appear all at once: if a machine turns into a machine from $$C$$ after one step, then it must have belonged to $$C$$ from the start. A collection with these two properties is called a **candidate**.

Now Ada can define the word without going in a circle. A machine of type $$\forall A.\,A\to A$$ is good if, for every candidate $$C$$, it turns machines from $$C$$ into machines from $$C$$ (Figure 4).

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-3/4.png" alt="Figure 4: A candidate C, and a machine that is good for ∀A. A→A. A machine that comes into C after a step has already been in C" loading="lazy">
  <figcaption>Figure 4: A candidate C, and a machine that is good for ∀A. A→A. A machine that comes into C after a step has already been in C</figcaption>
</figure>

The Skeptic doubts that the circle is really gone. The good machines of this type form a collection too, and if that collection is a candidate, then it is among the ones that Ada means when she says "every candidate". Ada agrees, but she sees no harm in it. To find the tallest person in this room, you have to compare everybody in it, and the tallest person is one of them. You do not need to know who it is before you start, because it is clear who is in the room. In the same way, it is clear which collections are candidates, since the two conditions speak only of steps and of stopping, and never of good machines.

In fact, this is just what she needs for $$S$$. Let $$G$$ be the collection of all good machines of type $$\forall A.\,A\to A$$. All of them stop. And if a machine turns into one of them after a step, it does the same with every input as that good machine does, so it is good as well. This makes $$G$$ a candidate.

Now suppose that $$S$$ is given a machine $$x$$ from $$G$$. Since $$x$$ is good for every candidate, Ada may choose $$G$$ itself, which means that $$x$$ turns machines from $$G$$ into machines from $$G$$. But $$x$$ is one of those machines. So $$x(x)$$ is in $$G$$ too, and everything in $$G$$ stops. Whatever good input the Skeptic gives to $$S$$, it will always stop.

The rest is work for the Clerk. He goes through the ways in which a machine with a label can be put together: a machine can be given an input, it can wait for an input and use it in its parts, and if there is a $$\forall$$ on its label, somebody can choose a type for $$A$$. In each case, Cleo shows him that good parts make a good machine. So every machine with a label is good, and every good machine stops. This is the method that Jean-Yves Girard found in order to prove this theorem. The Clerk walks to the entrance and puts up his notice.

## Does every machine that stops have a label?

The next morning, the Skeptic brings another machine. This time, his target is not the notice but the rule behind it. Machines without a label are kept out of the hall because they might run forever, and he suspects that some of them would in fact always stop. He has built one that certainly does, and he wants to see whether the Clerk can find a label for it.

Every machine is built from a plan. The plan is a text, just like a computer program, and once it is saved as a file, it is nothing but a long row of digits. This row can be read as a single number, which is enormous, but still a number. So every machine has a number, namely its own plan, and a machine that takes numbers can also take the plans of other machines.

This is what the new machine $$R$$ makes use of. It takes two numbers, $$n$$ and $$m$$, and reads $$n$$ as a plan. Then it does the Clerk's job, which it can do because he follows fixed rules when he decides on a label. If the plan gets the label $$\mathbb N\to\mathbb N$$, $$R$$ builds the machine and runs it on the input $$m$$. If not, it just shows 0. On a computer, a program that reads the text of another program and carries it out is called an **interpreter**. Many programs are run this way every day, and $$R$$ is an interpreter for machines.

So $$R$$ alone can do what all machines of this type do, even the ones that nobody has built yet. Yesterday, they proved that all of these machines stop, and so $$R$$ always stops too. The Skeptic puts it in front of the Clerk and waits.

The Clerk examines the parts, but he cannot find a label that fits. Ben thinks that they just have to keep looking, because a machine that always stops must have a label somewhere. Cleo, meanwhile, is wondering what she could build if $$R$$ did have one. She would take a number $$n$$, let $$R$$ run the machine with the plan $$n$$ on that same number $$n$$, and add 1 to the result:

$$D(n)=R(n,n)+1.$$

This new machine would consist only of parts with labels, so it would get the label $$\mathbb N\to\mathbb N$$. It would also have a plan, which is some number $$d$$. What would the machine do with its own plan? $$R(d,d)$$ is what the machine with the plan $$d$$ gives for the input $$d$$, and that machine is $$D$$. So the result would have to be greater than itself by 1:

$$D(d)=R(d,d)+1=D(d)+1.$$

For a machine that never stops, this need not be a contradiction. But $$D$$ has a label, so it stops and shows a number, and no number is greater than itself (Figure 5). $$R$$ can never have a label.

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-3/5.png" alt="Figure 5: Four machines with the plans p, q, r and d, and what they give if they receive these plans as numbers. D adds 1 to the green results, and in the last place, it would have to add 1 to its own result" loading="lazy">
  <figcaption>Figure 5: Four machines with the plans p, q, r and d, and what they give if they receive these plans as numbers. D adds 1 to the green results, and in the last place, it would have to add 1 to its own result</figcaption>
</figure>

"So your notice is true," the Skeptic says to the Clerk, "but there are machines that always stop, and you will never let them into the hall." The Clerk helps him carry $$R$$ down to the cellar, where they put it next to the machine from last week, which is still running.

## Closing

On Thursday, Theresa comes back. She reads the notice at the entrance, gives the two lists to a machine that Cleo has built for her, and sits down to wait. Like all the others in the hall, the machine has a label.

When the town hall is about to close, it is still working. The Clerk tells Theresa not to worry: it has been proved that this machine will stop.

"When?" asks Theresa.

The Clerk bends down and reads the label. It says what the machine takes in and what it gives back, and nothing else. He looks at Cleo, but all she knows is what they have proved.

"We all know now that it will stop," says the Skeptic. "It could be in a minute, or when nobody in this room is alive any more, and the label would be the same."

Just then, Ben comes up from the cellar with a sheet of paper in his hand. The machine from last week has finally stopped, and this is its result. Theresa reads it twice and calls her brother, and within a few minutes, the two of them have agreed. She thanks everybody and goes home.

The machine in the hall is still working. The Clerk goes to the entrance, takes out a pencil, and adds a word to his notice: "Every machine in this hall will stop eventually."

## Appendix: why every machine with a label stops

The labels in the story are the types of a language called System F. They are built from $$\mathbb N$$ and from variables such as $$A$$ by means of $$\to$$ and $$\forall$$. We leave the labels out while a machine is running, because they do not affect what it does. When a machine receives an input, it puts it into the places where it is needed, and this counts as one step.

A candidate is a collection $$C$$ of machines with the two properties from the story: every machine in $$C$$ stops, and if a machine $$t$$ becomes $$t'$$ after one step and $$t'$$ is in $$C$$, then $$t$$ is in $$C$$ as well. For every type, we now define the collection of its good machines, where any candidate may be chosen for each variable $$A$$ in the type.

The good machines of type $$\mathbb N$$ are those that stop and show a number. For a variable $$A$$, they are the machines in the candidate chosen for $$A$$. A machine $$t$$ is good for $$T\to U$$ if it stops, and if $$t(u)$$ is good for $$U$$ whenever $$u$$ is good for $$T$$. Finally, it is good for $$\forall A.\,T$$ if it is good for $$T$$ no matter which candidate is chosen for $$A$$.

First, the good machines of a type always form a candidate. They stop, and in the case of $$\forall$$, this already follows from a single choice. For the second property, let $$t$$ become $$t'$$ after one step, and let $$t'$$ be good for $$T\to U$$. If $$u$$ is good for $$T$$, then $$t(u)$$ becomes $$t'(u)$$ after one step. Since $$t'(u)$$ is good for $$U$$, so is $$t(u)$$. The other cases are similar.

Next, we go through the ways in which a machine gets its label. If $$t$$ has the type $$T\to U$$ and $$u$$ has the type $$T$$, then $$t(u)$$ is good because $$t$$ and $$u$$ are. Now take a machine that waits for an input $$x$$ of type $$T$$ and then does what is written in its plan $$t$$. Without an input, it stops, because there is nothing to do. Given a good $$u$$, it becomes $$t$$ with $$u$$ in place of $$x$$ after one step. The result is good, and so, by the second property, the machine was already good before this step.

If a machine has been built without any knowledge of $$A$$, it is good for every candidate, and hence for $$\forall A.\,T$$. Conversely, if a machine is good for $$\forall A.\,T$$ and somebody chooses the type $$V$$ for $$A$$, we take the good machines of type $$V$$ as the candidate. This is allowed because they do form one, even if $$V$$ is the type $$\forall A.\,T$$ itself. So every machine with a label is good, and therefore it stops.

## Notes

- **Names.** William Tait used good machines for types without $$\forall$$ in 1967. Jean-Yves Girard introduced the candidates in his thesis of 1972, where he called them *candidats de réductibilité*. Good machines are called reducible there.
- **The order of the steps.** Sometimes the next step can be made at several places in a machine. We have only shown that it stops if the steps are made in one particular order. Girard proved that it stops in every order, which requires slightly stronger conditions for a candidate.
- **How much is needed for the proof.** The proof speaks about all collections of machines, and this cannot be avoided altogether. A theory called second-order arithmetic can prove of each single machine with a label that it stops, but if it is consistent, it cannot prove this for all of them in one sentence. This follows from [Gödel's second incompleteness theorem]({% post_url 2026-12-25-godels-incompleteness-theorems %}).
- **Machines that run other machines.** An interpreter like $$R$$ can be written in any ordinary programming language, as long as the plans say which types their parts have. Without this information, as Joe Wells proved in 1994, no program can always decide whether there is a label. The argument about $$R$$ also depends on $$R$$ receiving the other machine as a number. It no longer works if the plan is not a number but something whose type depends on the label of the machine. In 2016, Matt Brown and Jens Palsberg used this to build a machine with a label that runs machines with labels, in a language that contains System F.
- **Receiving itself without a label.** What programs do when they receive themselves, and how such programs can still be understood as functions, is the subject of the article on the [Scott topology]({% post_url 2026-12-29-scott-topology %}).

## References

- William W. Tait, *Intensional Interpretations of Functionals of Finite Type I*, 1967
- Jean-Yves Girard, *Interprétation fonctionnelle et élimination des coupures de l'arithmétique d'ordre supérieur*, 1972
- Jean-Yves Girard, Yves Lafont and Paul Taylor, *Proofs and Types*, 1989
- J. B. Wells, *Typability and Type Checking in the Second-Order λ-Calculus Are Equivalent and Undecidable*, 1994
- Jean H. Gallier, *On Girard's "Candidats de Réductibilité"*, 1989
- Matt Brown and Jens Palsberg, *Breaking Through the Normalization Barrier: A Self-Interpreter for F-omega*, 2016
