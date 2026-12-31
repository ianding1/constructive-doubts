---
layout: post
title: "Polymorphism, Part 1: Parametricity"
subtitle: "How much can we know about a machine from its interface alone?"
description: "A dialogue about parametricity, which explains how much the type of a program says about its behavior, and shows why a sorting machine that never looks at the things it sorts can be tested with nothing but zeros and ones."
date: 2026-12-31 12:00:00 -0800
tags: [mathematics]
featured: true
series: polymorphism
part: 1
short_title: "Parametricity"
---
The harvest fair opens tomorrow morning, and Ada, Ben, Cleo, the Skeptic and the Clerk are standing in the town hall in front of a machine that fills half of the room. There will be thirty competitions, for pumpkins, cheeses, roses and many other things. In every competition, ten things have to be put in order, from the worst to the best. The Clerk is responsible for this, and Cleo has built the machine for him, in such a hurry that she finished it only last night and cannot say whether there is a mistake in it. This is why she has asked her friends to help her find out before the fair begins.

The things arrive in closed boxes. Ten boxes go into the machine in a row, and ten boxes come out in a row. Since the machine itself cannot look into them, it relies on a small device that is called a **judge**, and every competition has its own. The judge for the pumpkins has a scale inside, and the judge for the roses has a camera. The machine works in steps, and in every step, it takes two neighboring boxes and gives them to the judge. The judge gives them back with the worse one on the left and the better one on the right, but it does not say what it has seen. Then the machine puts the two boxes back into the row (Figure 1). After 45 of these steps, says Cleo, the whole row should be in order.

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-1/1.png" alt="Figure 1: One step of the machine. Only the judge looks into the boxes" loading="lazy">
  <figcaption>Figure 1: One step of the machine. Only the judge looks into the boxes</figcaption>
</figure>

The Clerk can only allow a machine that has been tested, and he asks Cleo what she has tested it with. "With pumpkins," says Cleo. Then it may be used for pumpkins, says the Clerk, and he asks about the other twenty-nine competitions. The Skeptic has a question too. Every year, somebody brings things that nobody has seen before, and he would like to know how they are going to test the machine with these.

<!--more-->

## The label on the machine

The Clerk begins by showing them what he has written on the machine this morning. In the town hall, every machine must have a **label**, and on this label, he writes the **type** of the machine. The type describes the interface. It says what goes into the machine and what comes out of it, and it says nothing about how the machine is built. If a number goes in and a number comes out, for example, the type of the machine is

$$\mathbb{N}\to\mathbb{N}.$$

The things that go in and come out have types too. Here, $$\mathbb{N}$$ is the type of the numbers, and in the same way, there is a type $$\mathsf{Pumpkin}$$ and a type $$\mathsf{Rose}$$. Two pumpkins together have the type $$\mathsf{Pumpkin}\times\mathsf{Pumpkin}$$, and a row of ten has the type $$\mathsf{Pumpkin}^{10}$$. The judge for the pumpkins receives two of them and gives back two, and so its type is

$$\mathsf{judge}_{\mathsf{Pumpkin}}:\;\mathsf{Pumpkin}\times\mathsf{Pumpkin}\to\mathsf{Pumpkin}\times\mathsf{Pumpkin}.$$

Cleo's machine is not made for a particular type, and so the Clerk has used the letter $$A$$, which can stand for any type. The machine receives a judge for $$A$$ and a row of ten things of type $$A$$, and it gives back a row of ten things of type $$A$$. The sign $$\forall$$ means "for every", and the whole type is

$$\mathsf{sort}:\;\forall A.\;(A\times A\to A\times A)\to A^{10}\to A^{10}.$$

Figure 2 shows how it is read. A machine with such a type is called **polymorphic**, which means that it has many forms.

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-1/2.png" alt="Figure 2: How the label of the sorting machine is read" loading="lazy">
  <figcaption>Figure 2: How the label of the sorting machine is read</figcaption>
</figure>

The Clerk is careful with the sign $$\forall$$. Before he writes it on a machine, he goes through all the parts, and none of them may use anything about $$A$$ that has not been handed to the machine from outside. This morning, he has done this with $$\mathsf{sort}$$. Its parts only carry boxes from one place to another and give them to the judge, and for this, they do not need to know what $$A$$ is.

"Then it can be used for everything," says Cleo. The Clerk answers that every judge can be plugged in, but that this is all he knows. The label promises that ten boxes come out, and it does not say in which order. The Skeptic adds that he could build a machine in five minutes that gives back every row exactly as it came in, and it would get the same label.

## What a mistake looks like

This means that they have to test whether the row really comes out in order. Ben has brought ten pumpkins, which weigh from 1 to 10 kilos. He puts them into the machine in a hundred different orders, and every time they come out from the lightest to the heaviest. This is enough for him.

It is not enough for Cleo. If there is a mistake that only shows up in a few orders, Ben may simply have missed it, and so she would like to try every possible order. There are 10 pumpkins for the first place, 9 for the second place, and so on, and the number of all orders is

$$10\cdot 9\cdot 8\cdots 2\cdot 1=3\,628\,800.$$

The machine needs ten seconds for a row, and so the test would take 420 days. "And then we would know that it can sort Ben's pumpkins," says the Skeptic.

Ada asks what a mistake would look like, and Cleo describes it. Somewhere in the row that comes out, there is a box $$x$$, and a better box $$y$$ is standing to the left of it. In order to see this, nobody has to know how much $$x$$ and $$y$$ weigh. It is enough to know that $$y$$ is better than $$x$$.

This gives Ada an idea. The machine does not know what $$A$$ is, and the judge is the only thing that it can use in order to find out something about the boxes. It cannot tell whether it is working with pumpkins and their judge, or with something else and another judge. This means that they can choose for themselves which $$A$$ and which judge they take for the test, she says. They do not need pumpkins for it, and they can take the simplest $$A$$ with which a mistake can still be seen. If all the things were alike, no order could be wrong, and so there must be at least two different things, a better one and a worse one.

Cleo goes out, and she comes back with a bucket of stones. From now on, she says, there will be only two kinds of boxes, some with a stone in them and some that are empty. A stone counts as better than nothing, and it takes her only a minute to build a judge that can tell the two apart.

The Skeptic is not convinced that a mistake with pumpkins can also be found with stones. The machine depends on the judge, and the judge for the stones is a different one. If it gives back two boxes in a different order than the judge for the pumpkins, then the machine puts them back in a different order too. From this step on, the row of stones has nothing to do with the row of pumpkins any more.

Ada admits that he is right. If there is a mistake in some row of pumpkins, she needs a row of stones in which the machine makes the same mistake. She takes the row with $$x$$ and $$y$$, and she wants to replace each pumpkin by a stone or by nothing, so that the two judges do the same thing at every step. In any case, $$y$$ has to become a stone and $$x$$ has to become nothing, or else the mistake cannot be seen. For the other pumpkins, she sets a limit. Everything that is at least as good as $$y$$ becomes a stone, and everything else becomes nothing. If $$y$$ weighs 7 kilos, for example, the pumpkins from 7 to 10 become stones, and the pumpkins from 1 to 6 become nothing.

Now they compare the two judges (Figure 3). If only one of two pumpkins has reached the limit, it is the better one. The judge for the pumpkins puts it on the right, and the judge for the stones puts the stone on the right too. If both have reached the limit, there are two stones, and if neither of them has, there are two empty boxes. In these cases, the two boxes are alike after the replacement, and it does not matter which of them is on the left. This means that the two judges always agree.

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-1/3.png" alt="Figure 3: Two boxes before and after the judge. It makes no difference whether the contents are replaced before or after" loading="lazy">
  <figcaption>Figure 3: Two boxes before and after the judge. It makes no difference whether the contents are replaced before or after</figcaption>
</figure>

The machine has no way to find out which of the two judges it has received, and so it carries the stones to the same places as the pumpkins. At the end, there is a stone where $$y$$ would be, and there is nothing where $$x$$ would be. A stone is standing to the left of an empty box, and the mistake can still be seen (Figure 4).

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-1/4.png" alt="Figure 4: A small machine for four boxes, in which a step is missing. The mistake with the pumpkins (limit 3) is also a mistake with the stones" loading="lazy">
  <figcaption>Figure 4: A small machine for four boxes, in which a step is missing. The mistake with the pumpkins (limit 3) is also a mistake with the stones</figcaption>
</figure>

Ada writes down the rule that they have used. The replacement is a function $$h:A\to B$$. In the example, $$A$$ is the type $$\mathsf{Pumpkin}$$, and $$B$$ is a type with two elements, a stone and nothing. If $$h$$ is applied to a pair or to a row, it replaces the contents of every box. The rule says that if the two judges agree, it makes no difference whether the contents are replaced before the sorting or after it. In symbols, if

$$h(\mathsf{judge}_A(p,q))=\mathsf{judge}_B(h(p),h(q))$$

for all $$p$$ and $$q$$ of type $$A$$, then

$$h(\mathsf{sort}(\mathsf{judge}_A,r))=\mathsf{sort}(\mathsf{judge}_B,h(r))$$

for every row $$r$$ of type $$A^{10}$$.

If the machine makes a mistake with some row of pumpkins, says Cleo, then it also makes a mistake with some row of stones. This means that they only need the stones, and with stones they can try every row. Each of the ten boxes has a stone in it or not, and this makes $$2^{10}=1024$$ rows. The whole test takes less than three hours.

Ben asks whether they have to do the same for the roses. Ada says that they do not. They have only used that some things are better than others, and nothing in the argument depends on the pumpkins.

## 1024 rows

They begin at six in the evening. Ben fills the boxes, Cleo watches the machine, Ada looks at the rows that come out, and the Clerk counts. The Skeptic has nothing to do. Cleo has built a second machine in case the first one breaks down, and he offers to test it in the room next door. Nobody has any objection.

Shortly before nine, Ada stops the machine. In row 993, there was a stone in each of the first five boxes and nothing in the last five, and now a stone is standing to the left of an empty box. When Cleo opens the cover, she finds that the thirty-first of the 45 steps is not carried out, because a cable has come loose.

Ben wants to know why he has not seen this with his pumpkins. Cleo calculates that this step only matters if the five heaviest pumpkins are in the first five places. This is the case for one order out of 252, and he has only tried a hundred. Among the 1024 rows of stones, there is also only a single one that shows the mistake, but with the stones, they were trying all the rows there are.

She connects the cable, and they begin again with the first row. At a quarter to twelve, they have finished the last one, and there was no mistake. Now they know that the machine can sort pumpkins, roses, and things that nobody has seen before, and the Clerk puts his stamp on it.

## The second machine

The Skeptic comes in from the room next door. He has tested the second machine with the same 1024 rows, and there was no mistake either. The Clerk reads the record, tries fifty of the rows himself, and finds that everything is right. He reaches for his stamp again.

Ben still has his ten pumpkins with him, and he puts them into the second machine. Nine of them come out in order. The pumpkin that weighs 7 kilos is standing at the far right, behind the one that weighs 10 (Figure 5).

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-1/5.png" alt="Figure 5: The second machine. With stones, it never makes a mistake" loading="lazy">
  <figcaption>Figure 5: The second machine. With stones, it never makes a mistake</figcaption>
</figure>

Cleo opens the cover and finds a scale in the floor of the machine. If a box weighs exactly 7 kilos, it is taken out of the row and put at the end. "I have tested it for hours, and it was always right," says the Skeptic. "Neither a stone nor nothing weighs 7 kilos. You could test it like this until the next harvest."

Then the test is worth nothing, says Ben, and he looks at the first machine, because perhaps there is something in it as well. Cleo is worried about something else. According to Ada's argument, a machine that makes a mistake with pumpkins also makes a mistake with stones, and nobody has found anything wrong with this argument. If it is right, the second machine cannot exist, but it is standing in front of them.

Ada goes through her argument again, and after each sentence she asks whether it is true for the second machine. "The machine does not know what $$A$$ is, and the judge is the only thing that it can use." She stops here, because the first sentence is already wrong. The second machine has a scale of its own, and with this scale it can tell a pumpkin of 7 kilos from a stone. It takes the pumpkin out of the row and leaves the stone in its place. Her argument is only right for a machine that does not look into the boxes, and the stones cannot tell them whether a machine does this.

The Skeptic asks which test they would like to use for this. If they try all the pumpkins of 7 kilos, he will choose 7.3 kilos next time, or roses with 31 petals.

In the meantime, the Clerk has noticed that the second machine has no label yet, and he begins to write one. He goes through the parts, and he comes to the one that weighs a box and compares the result with 7. The Clerk asks what the weight of an $$A$$ is. Nobody has handed it to the machine, and so he may not write a $$\forall$$. He can only write

$$\begin{aligned}\mathsf{spare}:\;&(\mathsf{Pumpkin}\times\mathsf{Pumpkin}\to\mathsf{Pumpkin}\times\mathsf{Pumpkin})\\&\to\mathsf{Pumpkin}^{10}\to\mathsf{Pumpkin}^{10}.\end{aligned}$$

According to this label, it is a machine for pumpkins, and it has to be tested with pumpkins. Ben has just done this, and the Clerk puts his stamp back into the bag.

Cleo compares this label with the one on the first machine. The Clerk could only write a $$\forall$$ there because none of the parts looks into the boxes, and this is what the first sentence of Ada's argument says. The label tells them that the first machine does the same with the stones as with the pumpkins, and the 1024 rows tell them that it makes no mistake with the stones. They need both in order to know that it can sort everything.

The Skeptic would like to have a $$\forall$$ on his machine all the same. The Clerk looks it up in his book, and there is a way. If the machine needs the weight of an $$A$$, then a scale for $$A$$ has to be handed to it from outside, just like the judge. The label is then

$$\forall A.\;(A\to\mathsf{Weight})\to(A\times A\to A\times A)\to A^{10}\to A^{10}.$$

"And then everybody can read on it that it weighs the boxes," says the Skeptic. He does not want to have this label.

## What a machine can do

The rule that Ada has written down is an example of **parametricity**. The idea behind it is that a machine with a $$\forall$$ cannot find out what $$A$$ is, and it cannot find out which judge it has received. If somebody secretly puts another type and another judge in their place, and if the two judges agree, the machine does not notice it, and it goes on in the same way as before.

There is such a rule for every type with a $$\forall$$, and in 1983, John Reynolds proved that a machine always obeys it if its parts have been checked as the Clerk does it. This means that once the label has been written, nobody has to open the machine again. A great deal of what it can do and what it cannot do can be read from its type.

Ben would like to see an example. Ada writes down the label of a machine that has no judge, and she does not tell the others how it is built:

$$\mathsf{move}:\;\forall A.\;A^{10}\to A^{10}$$

Cleo can say at once what this machine cannot do, although she has never seen it. It cannot sort, because nobody tells it which of two things is better. It cannot put anything new into the boxes either. It does not know what $$A$$ is, and the only things of type $$A$$ that it has are the ten that it has received. The only thing left for it to decide is which of them goes to which place. It can exchange neighbors, for example, or turn the whole row around. If it can make copies, it can even give back the first thing ten times.

Ben asks whether it could turn a row of pumpkins around and leave a row of roses as it is. Ada says that it cannot, and that a single test is enough to find out what it does with every row. They only have to put in ten slips of paper with the numbers from 1 to 10. Suppose that the slip with the number 2 comes out in the first place (Figure 6). Now take any other row, and let $$h$$ be the function that replaces each number by the thing that has this number in the row. This machine has no judge, and so there is no condition to check. The rule says that it makes no difference whether the slips are replaced after the machine or before it:

$$h(\mathsf{move}(1,2,\ldots,10))=\mathsf{move}(h(1),h(2),\ldots,h(10)).$$

On the left side, the slip with the number 2 is replaced by the second thing of the row, and it is in the first place. The right side is what the machine does with the row itself. In every row, the second thing therefore goes to the first place, whether it is a pumpkin or a rose, and the slips show the same for the other nine places.

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-1/6.png" alt="Figure 6: The numbers on the slips show what the machine does with every other row" loading="lazy">
  <figcaption>Figure 6: The numbers on the slips show what the machine does with every other row</figcaption>
</figure>

This means that they can even count these machines, says Cleo. For each of the ten places, there are ten things to choose from, and so there are exactly $$10^{10}$$ things that a machine with this label can do. Two of these machines may be built in very different ways, but if the slips come out in the same order, they do the same with every other row too.

Ben asks why they needed 1024 tests for $$\mathsf{sort}$$, if a single one is enough here. The reason is the judge, says Ada. With a judge, what the machine does can depend on what is in the boxes. A machine that receives more can also do more, and then its label says less about it. The label of the second machine says almost nothing about what it does, because this machine may use everything that there is to know about pumpkins.

## Closing

The next morning, the fair opens at eight o'clock, and the machine works without a pause. The Clerk plugs in a judge, ten boxes go in, ten boxes come out, and the winner is on the right.

In the afternoon, a woman puts ten boxes on the table, and next to them a judge that she has brought with her. She would prefer not to say what is in the boxes. The Clerk looks at the label of the machine, which begins with $$\forall A$$. He does not have to know what is in the boxes, and so he plugs in her judge without asking her again.

The Skeptic is sitting on the steps of the town hall, with the pumpkin of 7 kilos next to him. Ben brings him something to eat, and for a while they watch the people who are carrying their boxes home.

"You could tell what the machine does," says the Skeptic, "because there is something that it cannot see." He has been thinking about this since last night. There must be things that they cannot see either, wherever they stand and whatever they build. He would like to know what somebody could tell about them from this.

## Appendix: the general rule

Ada's rule is about $$\mathsf{sort}$$. For any other type with a $$\forall$$, the rule can be found as follows.

We begin with two types $$A$$ and $$B$$, and we decide which things of type $$A$$ **belong to** which things of type $$B$$. In the story, a pumpkin belongs to a stone if it has reached the limit, and to nothing if it has not. In general, we can choose this as we like. A thing may also belong to several things, or to none.

From this, we can say what belongs together for the other types.

- Two pairs belong together if their first things belong together and their second things belong together. For rows, it is the same with all ten places.
- Two machines belong together if they send things that belong together to things that belong together.
- For a type like $$\mathsf{Weight}$$, which does not contain the letter $$A$$, every thing belongs only to itself.

The rule says that if a machine with a $$\forall$$ is used once for $$A$$ and once for $$B$$, then these two uses belong together, whatever we have chosen at the beginning.

For $$\mathsf{sort}$$, this means that if two judges belong together, and two rows belong together, then the two results belong together. If we choose that every $$a$$ belongs to $$h(a)$$ and to nothing else, this is the rule that Ada has written down, and Figure 3 shows that the two judges in the story belong together.

Why is the rule true? The parts of a machine can do only a few things. They can hand on what they have received, make a pair or take one apart, and give something to another machine. If the things that go in belong together, then the results of each of these steps belong together too, and step by step, this follows for the whole machine. The Skeptic's scale is a part of a different kind. A pumpkin of 7 kilos belongs to a stone, but the scale sends the two to different weights, and these do not belong together.

## Notes

- **The names.** Christopher Strachey introduced the name "parametric polymorphism" in 1967, for functions that do the same thing for all types. John Reynolds called his result the abstraction theorem. Philip Wadler showed in 1989 how many facts about a program can be read from its type, and he called them "theorems for free".
- **The stones.** That a sorting machine of this kind only has to be tested with zeros and ones is known as the **0-1 principle**. It is explained in a book by Donald Knuth, and it is attributed to W. G. Bouricius. It is older than parametricity, and it can also be proved without it. Nancy Day, John Launchbury and Jeff Lewis pointed out the connection in 1999. Janis Voigtländer has found a similar result for another problem, in which three different values are needed.
- **What has to be checked in every row.** It is not enough that all the empty boxes come out on the left. There must also be as many stones as before. Otherwise, a machine that throws all the boxes away and gives back ten empty ones would pass the test.
- **A judge that speaks.** The judge in the story exchanges two boxes, but it does not tell the machine whether it has done this. If it said which of the two boxes is better, or that they are equally good, the stones would not be enough. Among ten boxes with stones or nothing, there are always two that are equally good, and among ten pumpkins there need not be. A machine could notice this difference and make mistakes only if no two boxes are equal. In the proof, the two judges would not agree any more, because two pumpkins with different weights can become two stones.
- **Judges that contradict themselves.** There must be an order for the things of type $$A$$. If a judge prefers the second rose to the first one, the third one to the second one, and the first one to the third one, then nobody can say what the right result is.
- **A machine that asks what $$A$$ is.** Suppose that a machine finds out whether $$A$$ has exactly two elements. If it has, the machine sorts the row, and otherwise it gives back the row as it came in. It makes no mistake with stones, and it has no scale and no camera. But it does not get a label with a $$\forall$$ either, because it uses something about $$A$$ that has not been handed to it. If [the law of excluded middle]({% post_url 2026-12-28-law-of-excluded-middle %}) is added to a type system, such a machine can be written down, and then the rule does not hold any more.
- **Programming languages.** In many languages, a program whose type begins with $$\forall A$$ can do more than the parts of the Clerk's machines. It may run forever, or stop with an error, or ask what type it has been given. Then the rule only holds with some restrictions, or not at all.
- **Checked by a computer.** The numbers in the story come from a program. It goes through the 45 steps for all the 1024 rows and for all the 3628800 orders. Without the thirty-first step, there are mistakes in 14400 of the orders, which is one out of 252, and in one of the rows. The second machine makes no mistake in any of the rows.

## References

- Christopher Strachey, *Fundamental Concepts in Programming Languages*, 1967
- John C. Reynolds, *Types, Abstraction and Parametric Polymorphism*, 1983
- Philip Wadler, *Theorems for Free!*, 1989
- Donald E. Knuth, *The Art of Computer Programming, Volume 3: Sorting and Searching*, 2nd edition, 1998
- Nancy A. Day, John Launchbury, Jeff Lewis, *Logical Abstractions in Haskell*, 1999
- Janis Voigtländer, *Much Ado about Two: A Pearl on Parallel Prefix Computation*, 2008
