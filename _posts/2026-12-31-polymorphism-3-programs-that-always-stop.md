---
layout: post
title: "Polymorphism, Part 3: Programs That Always Stop"
subtitle: "How can we know that a machine will stop before we start it?"
description: "A notice in a town hall promises that every machine with a label will stop. How Girard proved it, why the proof seems to go in a circle, and what the promise does not say."
date: 2026-12-31 13:30:00 -0800
tags: [mathematics]
featured: true
series: polymorphism
part: 3
short_title: "Programs That Always Stop"
---
On Tuesday of last week, one of the machines in the town hall got stuck. A woman called Theresa had come in the morning, because she and her brother have inherited sixty things from their parents and cannot agree on who should get what. Both of them had written down how much each thing means to them, and the machine was supposed to find a fair division. When the town hall closed, there was still no result. Nobody dared to switch the machine off, because it could have been finished in the next minute, and then the whole day would have been wasted. In the end, it was carried down to the cellar with a long cable, and it is still running there.

Since then, there has been a new rule. Only machines with a label may stand in the hall. The label says what a machine receives and what it gives back, which is called its **type**, and the Clerk only writes it after he has examined all the parts. This morning, he has also written a notice for the entrance: "Every machine in this hall will stop."

The Skeptic reads the notice before it is put up. He asks the Clerk how many of the machines he has tried out, and with how many inputs. The Clerk has not tried out any of them. He has only read their labels, and he thinks that no machine with a label can run forever, because in all these years, he has never seen one. "On Monday of last week, you had never seen a machine that got stuck," says the Skeptic, and he goes to Cleo's workshop to build one with a label.

<!--more-->

## The Skeptic's machine

In the afternoon, he comes back with a small machine that he calls $$S$$. It receives another machine $$x$$ and gives $$x$$ to $$x$$ itself as the input:

$$S(x)=x(x).$$

If $$S$$ receives $$S$$, it has to give $$S$$ to $$S$$, and then it is where it has begun. He shows it to the others, and it runs until Cleo pulls out the plug.

The Clerk wants to know which label this machine should have. At first, there does not seem to be any. If $$x$$ receives things of type $$A$$, its own type is $$A\to B$$, and it can only receive itself if $$A$$ and $$A\to B$$ are the same type. But the Skeptic knows that there are labels with the sign $$\forall$$, which means "for every". A machine of the type

$$\forall A.\;A\to A$$

receives a thing of any type $$A$$ and gives back a thing of the same type. [It has to work for every $$A$$, and it cannot find out what $$A$$ is]({% post_url 2026-12-31-polymorphism-1-parametricity %}). So $$A$$ can also be the type $$\forall A.\,A\to A$$, and then the machine may receive itself. If $$S$$ only accepts machines of this kind, the Clerk has nothing to object to, and he writes the label:

$$S:\;(\forall A.\,A\to A)\to(\forall A.\,A\to A).$$

The Skeptic wants to give $$S$$ to $$S$$ again, but now the Clerk holds his hand over the opening. This machine accepts things of type $$\forall A.\,A\to A$$, and its own label says something else. Cleo looks for an input that is allowed, and she finds the machine $$\mathsf{id}$$, which gives back everything unchanged. $$S$$ gives $$\mathsf{id}$$ to $$\mathsf{id}$$, this gives back $$\mathsf{id}$$, and everything stops (Figure 1).

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-3/1.png" alt="Figure 1: If S receives itself, it never stops, but its label does not allow this. If it receives id, it stops" loading="lazy">
  <figcaption>Figure 1: If S receives itself, it never stops, but its label does not allow this. If it receives id, it stops</figcaption>
</figure>

The Clerk picks up his notice, but the Skeptic does not let him go. One machine has failed, and he can build another one tomorrow. If the notice is supposed to be true for all the machines that will ever get a label, somebody has to prove it.

## How can we know which machines stop?

Ben thinks that this is easy. A machine is assembled from smaller parts, and if every part stops, the whole machine must stop too. But Cleo points at $$S$$. If it is switched on without an input, it has nothing to do, and it stands still. The machine of this afternoon was made of two such parts, $$S$$ and once more $$S$$. Each of them stands still on its own, but together, they run forever. What a part does on its own says nothing about what it does together with others.

There are infinitely many labels, and Cleo cannot think about all of them at once. She wants to begin with a small collection of machines of which she can be sure that they stop, and then make it larger, one type after the other, until every machine with a label belongs to it. The machines in this collection are called **good**.

She begins with the type $$\mathbb N$$. A machine of this type does not receive anything, and it is good if it stops and shows a number. The next type is $$\mathbb N\to\mathbb N$$. As long as such a machine has no input, it stands still, but $$S$$ has done this too, and so Cleo also asks what happens afterwards. The machine is only good if it shows a number for every number that it receives.

In the same way, she can go on to larger types. If she already knows which machines of the types $$A$$ and $$B$$ are good, a machine of type $$A\to B$$ is good if it stops as long as it has no input, and if it gives a good result for every good input. After $$\mathbb N\to\mathbb N$$, for example, she can explain the type $$(\mathbb N\to\mathbb N)\to\mathbb N$$, because its inputs are the machines that she has just spoken about (Figure 2). And if a good machine receives a good input, the result is good again, because this is what the word means. So nothing can go wrong when good machines are put together.

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-3/2.png" alt="Figure 2: What it means to be good is explained for the small types first, and then for the larger ones" loading="lazy">
  <figcaption>Figure 2: What it means to be good is explained for the small types first, and then for the larger ones</figcaption>
</figure>

"And what about the machines for every $$A$$?" asks the Skeptic. Cleo would call a machine of type $$\forall A.\,A\to A$$ good if it is good for each $$A$$. She begins with the numbers, where it must turn numbers into numbers. Then she takes $$\mathbb N\to\mathbb N$$, and then other types. But one of the types that she has to take is $$\forall A.\,A\to A$$ itself, and in order to know which inputs are good there, she must already know what she is just trying to explain (Figure 3).

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-3/3.png" alt="Figure 3: For the type with ∀, the explanation leads back to itself" loading="lazy">
  <figcaption>Figure 3: For the type with ∀, the explanation leads back to itself</figcaption>
</figure>

She cannot leave out this case either. When the Clerk wrote the label for $$S$$, it was exactly the one that he needed.

## What does "for every type" mean?

"You always want to know which type $$A$$ is," says Ada. "The machine does not know it." It only receives something, and it has to give back something of the same kind. If the good things of type $$A$$ were replaced by some other collection $$C$$ of machines, it could not notice this, and it would have to turn things from $$C$$ into things from $$C$$ again. She suggests that they do not speak about types at all, and take any collection.

Cleo is afraid that this is too much. If somebody chooses a collection that contains the machine from the cellar, they cannot prove that anything stops. So they need two conditions for $$C$$. The first one is that every machine in $$C$$ stops. The second one is needed because no result is there at once. If a machine is running and has become a machine from $$C$$ after one step, then it has belonged to $$C$$ from the beginning. A collection with these two properties is called a **candidate**.

Now Ada can explain the word without a circle. A machine of type $$\forall A.\,A\to A$$ is good if it turns the machines of every candidate $$C$$ into machines of the same candidate (Figure 4).

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-3/4.png" alt="Figure 4: A candidate C, and a machine that is good for ∀A. A→A. A machine that comes into C after a step has already been in C" loading="lazy">
  <figcaption>Figure 4: A candidate C, and a machine that is good for ∀A. A→A. A machine that comes into C after a step has already been in C</figcaption>
</figure>

The Skeptic does not believe that the circle is gone. The good machines of this type are a collection too, and if this collection is a candidate, then Ada speaks about it herself when she says "every candidate". Ada agrees, but she does not see any harm in it. If somebody asks for the tallest person in this room, he has to compare everybody in the room, and the tallest person is one of them. Nobody has to know who it is before the search can begin, because it is clear who is in the room. Here, it is clear which collections are candidates, because the two conditions only speak about steps and about stopping, and not about good machines.

This is even what she needs for $$S$$. She calls the collection of the good machines of type $$\forall A.\,A\to A$$ by the name $$G$$. All of them stop, and if a machine turns into one of them after a step, it does the same with every input as the good one, and so it is good as well. This means that $$G$$ is a candidate.

If $$S$$ receives a machine $$x$$ from $$G$$, then $$x$$ is good for every candidate, and she may choose $$G$$ itself. So $$x$$ turns the machines from $$G$$ into machines from $$G$$. But $$x$$ is one of these machines, and so $$x(x)$$ is in $$G$$ too, and everything in $$G$$ stops. The Skeptic can give $$S$$ any good input that he likes, and it will always stop.

What is left is work for the Clerk. He goes through the ways in which a machine with a label can be put together. A machine can be given an input, it can wait for an input and use it in its parts, and if there is a $$\forall$$ on the label, somebody can choose a type for $$A$$. In each case, Cleo shows him that good parts make a good machine. So every machine with a label is good, and every good machine stops. This is the method of Jean-Yves Girard, and he found it in order to prove this theorem. The Clerk goes to the entrance and puts up his notice.

## Does every machine that stops have a label?

The next morning, the Skeptic brings another machine. He does not want to attack the notice any more, but the rule behind it. Machines without a label are kept out of the hall because they could run forever, and he suspects that some of them would always stop. He has built a machine that certainly stops, and now he wants to see whether the Clerk can find a label for it.

Every machine is built from a plan. The plan is a text, just like the program of a computer, and if it is saved as a file, the file is nothing but a long row of digits. This row can be read as a single number, which is enormous, but still a number. So every machine has a number, namely its own plan, and a machine that receives numbers can also receive the plans of other machines.

The new machine $$R$$ makes use of this. It receives two numbers $$n$$ and $$m$$, and it reads $$n$$ as a plan. Then it does the work of the Clerk, who follows fixed rules when he decides on a label. If the plan gets the label $$\mathbb N\to\mathbb N$$, $$R$$ builds this machine and lets it run with the input $$m$$. If not, it just shows 0. On a computer, a program that reads the text of another program and does what is written there is called an **interpreter**. Many programs are run in this way every day, and $$R$$ is an interpreter for machines.

So $$R$$ alone can do what all the machines of this type do, even those that nobody has built yet. They have proved yesterday that all of them stop, and so $$R$$ always stops too. The Skeptic puts it in front of the Clerk and waits.

The Clerk examines the parts, and he cannot find a label that fits. Ben thinks that they only have to look longer, because a machine that always stops must have a label somewhere. But Cleo thinks about what she could build if $$R$$ had a label. She would take a number $$n$$, let $$R$$ run the machine with the plan $$n$$, give it the same number $$n$$ as the input, and add 1 to the result:

$$D(n)=R(n,n)+1.$$

This new machine would only consist of parts with labels, and so it would get the label $$\mathbb N\to\mathbb N$$. It would also have a plan, and this plan is a number $$d$$. Then she would ask what the machine does with its own plan. Because $$R(d,d)$$ is what the machine with the plan $$d$$ gives for the input $$d$$, and $$D$$ is this machine, the result would have to be greater than itself by 1:

$$D(d)=R(d,d)+1=D(d)+1.$$

If a machine never stops, this does not have to be a contradiction. But $$D$$ has a label, and so it stops and shows a number, and no number is greater than itself (Figure 5). So $$R$$ can never have a label.

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-3/5.png" alt="Figure 5: Four machines with the plans p, q, r and d, and what they give if they receive these plans as numbers. D adds 1 to the green results, and in the last place, it would have to add 1 to its own result" loading="lazy">
  <figcaption>Figure 5: Four machines with the plans p, q, r and d, and what they give if they receive these plans as numbers. D adds 1 to the green results, and in the last place, it would have to add 1 to its own result</figcaption>
</figure>

"Then your notice is true," says the Skeptic to the Clerk, "but there are machines that always stop, and you will never let them into the hall." The Clerk helps him to carry $$R$$ down to the cellar, and they put it next to the machine from last week, which is still running.

## Closing

On Thursday, Theresa comes back. She reads the notice at the entrance, gives her two lists to a machine that Cleo has built for her, and sits down. The machine has a label, like all the others in the hall.

When the town hall is about to close, it is still working. The Clerk tells Theresa that she does not have to worry, because it has been proved that this machine will stop.

"When?" asks Theresa.

The Clerk bends down and reads the label. It says what the machine receives and what it gives back, and there is nothing else on it. He looks at Cleo, but she only knows what they have proved.

"We all know now that it will stop," says the Skeptic. "It can be in a minute, or when nobody in this room is alive any more, and the label would be the same."

At this moment, Ben comes up from the cellar with a sheet of paper in his hand. The machine from last week has just stopped, and this is its result. Theresa reads it twice and calls her brother, and after a few minutes, the two of them have agreed. She thanks everybody and goes home.

The machine in the hall is still working. The Clerk goes to the entrance, takes a pencil, and adds a word to his notice: "Every machine in this hall will stop eventually."

## Appendix: why every machine with a label stops

The labels in the story are the types of a language that is called System F. They are made from $$\mathbb N$$ and from variables such as $$A$$ with the help of $$\to$$ and $$\forall$$. We leave the labels away while a machine is running, because they do not change what it does. A machine that has received an input puts it into the places where it is needed, and this is one step.

A candidate is a collection $$C$$ of machines with the two properties from the story: every machine in $$C$$ stops, and if a machine $$t$$ becomes $$t'$$ after one step and $$t'$$ is in $$C$$, then $$t$$ is in $$C$$ as well. For every type, we now define the collection of the good machines, and for each variable $$A$$ in this type, we may choose any candidate.

The good machines of type $$\mathbb N$$ are those that stop and show a number. For a variable $$A$$, they are the machines in the candidate that has been chosen for $$A$$. A machine $$t$$ is good for $$T\to U$$ if it stops, and if $$t(u)$$ is good for $$U$$ whenever $$u$$ is good for $$T$$. It is good for $$\forall A.\,T$$ if it is good for $$T$$, no matter which candidate is chosen for $$A$$.

First, the good machines of a type are always a candidate. They stop, and in the case of $$\forall$$, this is true because it is already true for a single choice. For the second property, let $$t$$ become $$t'$$ after one step, and let $$t'$$ be good for $$T\to U$$. If $$u$$ is good for $$T$$, then $$t(u)$$ becomes $$t'(u)$$ after one step, which is good for $$U$$, and so $$t(u)$$ is good for $$U$$ too. The other cases are similar.

Then we go through the ways in which a machine gets its label. If $$t$$ has the type $$T\to U$$ and $$u$$ has the type $$T$$, then $$t(u)$$ is good because $$t$$ and $$u$$ are good. If a machine waits for an input $$x$$ of type $$T$$ and then does what is written in its plan $$t$$, it stops as long as it has no input, because there is nothing to do. If it receives a good $$u$$, it becomes $$t$$ with $$u$$ in the place of $$x$$ after one step. This is good, and by the second property, it has been good before this step.

If a machine has been built without any knowledge about $$A$$, it is good for every candidate, and so it is good for $$\forall A.\,T$$. And if a machine is good for $$\forall A.\,T$$ and somebody chooses the type $$V$$ for $$A$$, we take the good machines of type $$V$$ as the candidate. We can do this because they are one, even if $$V$$ is the type $$\forall A.\,T$$ itself. So every machine with a label is good, and it stops.

## Notes

- **Names.** William Tait used good machines for types without $$\forall$$ in 1967. In his thesis of 1972, Jean-Yves Girard found the candidates, and he called them *candidats de réductibilité*. The good machines are called reducible there.
- **The order of the steps.** Sometimes there are several places in a machine where the next step can be made. We have only shown that it stops if the steps are made in one particular order. Girard proved that it stops in every order, and for this, the conditions for a candidate must be a little stronger.
- **How much is needed for the proof.** The proof speaks about all collections of machines. This cannot be avoided altogether. The theory that is called second-order arithmetic can prove for each single machine with a label that it stops, but if it is consistent, it cannot prove it for all of them in one sentence. This follows from [Gödel's second incompleteness theorem]({% post_url 2026-12-25-godels-incompleteness-theorems %}).
- **Machines that run other machines.** An interpreter like $$R$$ can be written in any ordinary programming language, but the plans have to say which types their parts have. Joe Wells proved in 1994 that without this information, no program can always decide whether there is a label. The argument about $$R$$ needs that $$R$$ receives the other machine as a number. If the plan of a machine is not a number, but has a type that depends on the label of this machine, the argument does not work any more. In 2016, Matt Brown and Jens Palsberg used this to build a machine with a label that runs machines with labels, in a language that contains System F.
- **Receiving itself without a label.** What programs do if they receive themselves, and how such programs can still be understood as functions, is the subject of the article on the [Scott topology]({% post_url 2026-12-29-scott-topology %}).

## References

- William W. Tait, *Intensional Interpretations of Functionals of Finite Type I*, 1967
- Jean-Yves Girard, *Interprétation fonctionnelle et élimination des coupures de l'arithmétique d'ordre supérieur*, 1972
- Jean-Yves Girard, Yves Lafont and Paul Taylor, *Proofs and Types*, 1989
- J. B. Wells, *Typability and Type Checking in the Second-Order λ-Calculus Are Equivalent and Undecidable*, 1994
- Jean H. Gallier, *On Girard's "Candidats de Réductibilité"*, 1989
- Matt Brown and Jens Palsberg, *Breaking Through the Normalization Barrier: A Self-Interpreter for F-omega*, 2016
