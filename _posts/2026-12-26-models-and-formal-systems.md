---
layout: post
title: "Models and Formal Systems"
subtitle: "If a proof can be checked without knowing what it means, why ask what it means?"
description: "A dialogue about what models are for: the parallel axiom, the law of excluded middle, and numbers that cannot be reached by counting."
date: 2026-12-26 10:00:00 -0800
tags: [mathematics]
featured: true
---
Ada, Ben and Cleo are sitting around a table and talking about a triangle. Two of its sides are equally long, and they want to prove that the two angles at the third side are equal too. After some time they have written down a proof, and they give it to the Clerk, who checks such things.

The Clerk has a book of geometry. It contains **axioms**, which are statements that are accepted without a proof, and rules, which say how a new statement may be obtained from earlier ones. A book of this kind is called a **formal system**. The Clerk compares every line of the proof with his book, and he puts a stamp on it.

Ben asks him which triangle he was thinking of. The Clerk does not understand the question. The signs on the paper agree with the signs in the book, and he does not have to know what the word "triangle" stands for, or the word "point".

The Skeptic is sitting at the table too. What does the Clerk do with a statement that has no proof, he asks. The Clerk answers that he can only check what somebody gives him. So if nobody brings a proof, says the Skeptic, we do not know whether there is none, or whether people have not searched long enough. There are infinitely many ways to write down a list of statements, and nobody can look through all of them. He opens his notebook and writes:

> Nobody can know that a statement cannot be proved.

<!--more-->

## Can anybody know that there is no proof?

The Skeptic has a famous example. In the book of geometry there is an axiom about parallel lines. It says that for every line $$g$$, and for every point $$P$$ that is not on it, there is exactly one line through $$P$$ that never meets $$g$$ (Figure 1).

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/1.png" alt="Figure 1: The axiom about parallel lines" loading="lazy">
  <figcaption>Figure 1: The axiom about parallel lines</figcaption>
</figure>

This axiom is longer than the others, and for about two thousand years many people thought that it was not necessary. They tried to prove it from the other axioms, and nobody succeeded. They had searched for a very long time, says the Skeptic, and they still did not know whether there was a proof.

Cleo proposes to give the work to a computer. A program could write down all the proofs one after another, first the short ones and then the longer ones, and it stops when it finds a proof of this axiom. And if there is none, asks the Skeptic. Then the program runs and runs, and after a thousand years you will know as much as today. Cleo has to admit that her program cannot give this answer.

Ada does not want to look at the proofs at all. The Clerk does not have to know what the words "point" and "line" stand for, she says. So they could give these words another meaning, and he would accept the same proofs. She proposes to look for a meaning for which all the other axioms are true, and the axiom about parallel lines is false.

This would be a strange world, says Ben. Through $$P$$ there would be no line that never meets $$g$$, or there would be more than one. He tries to get more than one. He draws a line through $$P$$ which is almost parallel to $$g$$. The two lines do meet, but so far away that the point is not on his sheet of paper any more. If the world ended at the edge of the paper, they would never meet. This gives him an idea. He draws a circle, and everything outside of it does not count any more. The word "point" now stands for a point inside the circle, and the word "line" stands for a straight line from one side of the circle to the other, without its two ends.

The Skeptic objects at once. In the book of geometry, he says, a line can always be made longer. But the lines in this drawing end at the circle. If somebody walks along such a line, he will arrive at the edge after a few steps, and then he cannot go on.

This depends on how long his steps are, says Ben. He reminds them of a photograph of a long straight road with lampposts. On the road, the distance from one lamppost to the next is always the same. On the photograph, the lampposts stand closer and closer together, and all of them are in front of the horizon. The horizon is only a few centimeters away from the first lamppost on the paper. But somebody who walks along the road never arrives there, because there is always another lamppost before it.

The circle has to be read in the same way. Ben must say in any case what the word "distance" stands for in his world, and he chooses it so that equal steps look shorter and shorter in the drawing towards the edge. Suppose that somebody starts in the middle. After the first step, he has gone $$\tfrac12$$ of the way to the edge in the drawing. After the second step it is $$\tfrac45$$, after the third $$\tfrac{13}{14}$$, and after the fourth $$\tfrac{40}{41}$$ (Figure 2). There is always something left, and the next step covers only a part of it. So he can take as many steps as he likes, and every step brings him to another point inside the circle.

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/2.png" alt="Figure 2: Equal steps on a road and inside the circle" loading="lazy">
  <figcaption>Figure 2: Equal steps on a road and inside the circle</figcaption>
</figure>

But somebody who walks there will notice that his steps become shorter, says the Skeptic. Ben asks how he should notice it. If he measures his steps with a ruler, then the ruler becomes shorter in the drawing too, in the same way as the steps. In his world, all the steps are equally long. Only we see them become shorter, because we look at the drawing from outside and use our own ruler. The edge does not belong to his world, as the horizon does not belong to the road. So for him, the line has no end.

They ask the Clerk to read out the axioms one after another, and they check each of them for the drawing. Through two points there is exactly one line, and this is still correct. Every line can be made longer, and this is correct too, because distances are measured in Ben's way. It takes them some time, but in the end all the axioms hold, except for the one about parallel lines. Through a point $$P$$ there are many lines that never meet $$g$$ (Figure 3).

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/3.png" alt="Figure 3: Through P there are many lines that never meet g" loading="lazy">
  <figcaption>Figure 3: Through P there are many lines that never meet g</figcaption>
</figure>

And why should there be no proof now, asks the Skeptic. Ada asks him to imagine that somebody brings one. The proof begins with the other axioms, and all of them are true inside the circle. Every further line follows from earlier lines by a rule, and a rule never leads from true statements to a false one. So everything in this proof is true inside the circle. But the proof has to end with the axiom about parallel lines, and inside the circle this axiom is false. So nobody can ever bring such a proof.

They have not looked at a single proof, and yet they know something about all of them. An example in which all the axioms of a book hold is called a **model** of the book. The model inside the circle was described by Eugenio Beltrami in 1868, and after this nobody had to search any longer.

The Skeptic crosses out his sentence.

## What is a book about?

But the Skeptic has noticed something else. The Clerk's book speaks about points and lines, and he has always thought that he knew what they are. Now there are two models. In one of them the lines are the ordinary lines in the plane, and in the other one they are inside a circle. The book does not say which of them it means. He writes:

> If a book has more than one model, nobody can know what it is about.

Ben does not agree. The book of geometry is about the plane, he says, and everybody who has ever drawn a line knows this. The circle was only a trick. He proposes to write the axiom about parallel lines into the book again, and then the circle is no model any more. The Skeptic asks him whether he can promise that there is no third world, still stranger than the circle, in which all the axioms hold, including the one about parallel lines. Ben cannot promise it.

Ada does not see why the book should be about one thing only. If a proof were good for a single world only, she says, they would have to write it again for the next world. She takes the proof that the Clerk has stamped, about the triangle with two sides of the same length. It is short. Ada turns the triangle over, and compares it with the triangle that she had before. The left side and the right side have changed places, but they are equally long, and the angle between them is the same. So the turned triangle fits exactly on the old triangle, and each of the two angles lies on the other. In this proof, nothing is said about parallel lines. So the result holds in the plane, and it also holds inside the circle, and Ada draws a triangle of this kind there too. The proof was written only once, and it is correct for both of them (Figure 4).

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/4.png" alt="Figure 4: What has been proved holds in every model" loading="lazy">
  <figcaption>Figure 4: What has been proved holds in every model</figcaption>
</figure>

The Skeptic wants to see this with his own eyes. He puts a protractor on the triangle inside the circle. Of the two angles that should be equal, one has $$68$$ degrees, he says, and the other one has $$43$$ degrees. And together with the third angle, which has $$69$$ degrees, they add up to $$180$$ degrees, as in every ordinary triangle. So either the proof is wrong, or the circle is not a model.

You have measured the angles on the paper, says Ben. Inside the circle, you cannot measure distances with a ruler, and with the angles it is the same. Near the edge every step looks shorter, and a step towards the edge looks even shorter than a step to the side. So the drawing is pressed together there, more in one direction than in the other, and the angles are distorted.

Then show me a drawing in which I can measure the angles, says the Skeptic. Cleo calculates such a drawing with her computer. It is like a map of the Earth, she says. A flat sheet of paper cannot show everything correctly, and so there are different maps for different purposes. Ben's map shows the lines straight, and the angles wrong. For the second map, she moves every point towards the middle, in such a way that all the angles are correct. Then the lines become curves (Figure 5). This map is well known, and Henri Poincaré used it in the 1880s. The Skeptic puts his protractor on it. The two angles are equal, and each of them has $$36$$ degrees.

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/5.png" alt="Figure 5: The same triangle on two maps of the same world" loading="lazy">
  <figcaption>Figure 5: The same triangle on two maps of the same world</figcaption>
</figure>

So the book is about everything in which its axioms hold, says Ada. She does not need to know which of these worlds somebody is thinking of. If we prove something, we know it for all the models at once, also for those that nobody has thought of yet.

The Skeptic is not satisfied. Whatever has a proof is true in all the models, he says. But there may also be a statement that is true in all the models and has no proof, and then neither a proof nor a model would help us.

He believes that he has found such a statement. He takes a very small book. It is about people, and its only axiom says that everybody knows somebody. His statement is "somebody knows himself". This is true wherever he looks, he says, because every person knows himself. But the book does not say so, and he does not see how it could be proved from this axiom. So here is a statement that is true in all the models, and it has no proof.

It has no proof, says Cleo, but it is not true in all the models. She will make a world in which it is false. She begins with one person, and she calls her Anna. By the axiom, Anna knows somebody. Cleo decides that it is not Anna herself, and so she needs a second person, whom she calls Bea. Bea has to know somebody too, and Cleo decides that it is Anna. Now nobody else is needed (Figure 6). Everybody in this world knows somebody, as the axiom demands, and nobody knows himself.

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/6.png" alt="Figure 6: A world in which the axiom is true and the statement is false" loading="lazy">
  <figcaption>Figure 6: A world in which the axiom is true and the statement is false</figcaption>
</figure>

But every real person knows himself, says the Skeptic, and Anna and Bea are only two names. If this is important to you, says Ada, you have to write it into the book. The axiom only says that everybody knows somebody, and in Cleo's world this is true. So it is a model, and the Skeptic has to look for another statement.

He tries it with a larger book. This time Cleo may come to a contradiction, he says, whatever she decides. Then I have a proof, says Cleo. If every attempt to make such a world leads to a contradiction, then the statement has to be true whenever the axioms are true, and the steps to the contradiction show why. So she always gets one of the two, a proof of the statement or a world in which it is false.

Or you will need more and more names, says the Skeptic, and you will never be finished. This is a difficulty that Cleo cannot remove, because many books really need infinitely many names. But in 1929, Kurt Gödel proved that there is always a proof or such a world, at least for books that are written in the usual language of logic. This is called the **completeness theorem**. So it does not matter that Cleo cannot write down all the names herself.

So the statement that the Skeptic was looking for does not exist. If a statement is true in every model, then there is a proof of it (Figure 7).

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/7.png" alt="Figure 7: A proof and a model answer opposite questions" loading="lazy">
  <figcaption>Figure 7: A proof and a model answer opposite questions</figcaption>
</figure>

But the Skeptic has not finished. Ada is content with many worlds, he says, but there is only one space around us, and it cannot be like the plane and like the inside of the circle at the same time. Which of the two is it? The book does not say it.

This is the question that Ben finds important, and he wants to answer it by a measurement. With the axiom about parallel lines, the Clerk can prove that the three angles of a triangle add up to exactly $$180$$ degrees. Inside the circle, the sum is always smaller than $$180$$ degrees, if the angles are measured correctly. For the triangle of the Skeptic, it was $$60+36+36=132$$ degrees. And the larger a triangle is, the smaller is the sum. So we have to take a very large triangle, says Ben, and measure its angles. The book cannot tell us what we will find. But it tells us what we have to measure, and what the result will mean.

The Skeptic looks at his sentence again. He has written that nobody can know what the book is about. But the book says exactly what Ben would find in each of the two worlds, and so they can use it to tell the worlds apart. He crosses the sentence out.

But he does not trust the measurement. Every measurement has a small error, he says. If the sum is clearly smaller than $$180$$ degrees, then you will find it out some day, when your instruments are good enough. But if it is exactly $$180$$ degrees, you will never be sure. Ben has to admit this.

## Can people argue who use different rules?

Ben does not like how this has ended. Perhaps we can never find out what the exact sum is, he says. But it is exactly $$180$$ degrees, or it is not. This much he knows without any measurement. The Skeptic asks him which of the two it is. Ben does not know this, of course.

Then I cannot write it down in my book, says Cleo. Her proofs have to run on a computer, and so she uses a book of **type theory**, in which every proof is a program. If somebody proves "$$A$$ or $$B$$" to her, her program usually has to do one thing if $$A$$ is the case, and another thing if $$B$$ is the case. So the proof has to say which case it is. In her book, a statement is a type, and "$$A$$ or $$B$$" is the sum type $$A+B$$. An element of this type says either "it is the first case", and contains a proof of $$A$$, or it says "it is the second case", and contains a proof of $$B$$ (Figure 8). For "$$7$$ is even or $$7$$ is odd", for example, it is the second case, and the proof has to contain a proof that $$7$$ is odd. So which case is it for your triangle, she asks Ben.

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/8.png" alt="Figure 8: In Cleo's book, a proof of &quot;A or B&quot; says which case it is" loading="lazy">
  <figcaption>Figure 8: In Cleo's book, a proof of &quot;A or B&quot; says which case it is</figcaption>
</figure>

Ben cannot say which case it is, and he does not see why he should. When he says "or", he only means that there is no third possibility. In his logic, "$$P$$ or not $$P$$" holds for every statement $$P$$, and this rule is called the **law of excluded middle**. He has used it all his life, and it has never led him to a false result.

For every statement, asks Cleo. Then I would need a program that takes any statement $$P$$, and tells me which of the two cases it is, with a proof. Let us call it the **decision program**. It could answer every question of mathematics. I would like to have it, but I do not know how to write it. So your rule is not in my book.

This may be important for a computer, says Ben, but a proof is also good if it does not say which case it is. Cleo wants to try this out. A number is called rational if it can be written as a fraction of two whole numbers, and $$\sqrt2$$ is not rational. She needs two numbers $$a$$ and $$b$$ that are not rational, although $$a^b$$ is rational. Ben finds a proof that there are such numbers (Figure 9). He looks at $$\sqrt2^{\sqrt2}$$. This number is rational, or it is not rational.

- If it is rational, he takes $$a=\sqrt2$$ and $$b=\sqrt2$$, and he is done.
- If it is not rational, he takes $$a=\sqrt2^{\sqrt2}$$ and $$b=\sqrt2$$. Then $$a^b=\sqrt2^{\sqrt2\cdot\sqrt2}=\sqrt2^{\,2}=2$$, and he is done as well.

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/9.png" alt="Figure 9: Ben's proof does not say which two numbers they are" loading="lazy">
  <figcaption>Figure 9: Ben's proof does not say which two numbers they are</figcaption>
</figure>

Very nice, says Cleo, and which two numbers are they? Ben does not know. He has proved that there are such numbers, and he cannot name them. The Skeptic is delighted. This is what I have always suspected, he says. You bring a proof, and afterwards nobody knows more than before.

Cleo does not want to give up proofs because of this. She reads Ben's proof again, and she looks for the place where the numbers have been lost. Both cases tell her exactly which numbers to take. But she has to know which case it is, and this is what Ben cannot tell her. He only knows that $$\sqrt2^{\sqrt2}$$ is rational or not rational. So only this one rule is to blame, she tells the Skeptic. If somebody proves to her without it that there are such numbers, then she can let the proof run as a program, and in the end she has the numbers.

Now Ben has to defend himself against both of them. There is no mistake in his proof, he says. An hour ago he did not know whether there are such numbers, and now he knows it. If Cleo does without the rule, she will lose this proof and many others. Cleo replies that she does not call his result false. But he calls something a proof that does not give her what it promises.

The Skeptic does not have to say anything against proofs any more, because the two of them do it for him. They do not even agree on what a proof is, he says. If two people argue, they need logic to find out who is right, and these two have different rules of logic. He writes:

> If two people use different rules of logic, nobody can settle their dispute.

Ada finds that they can compare the two books without deciding which of them is right. She puts the rules of logic next to each other. All the rules that Cleo uses are correct for Ben too, and only one of his rules is missing in her book. So whatever Cleo can prove, Ben has to accept, but not the other way round. His logic is called **classical logic**, and hers is called **intuitionistic logic**.

You do not even know whether the two books are really different, says the Skeptic. Cleo has only said that she does not know how to write the decision program. Perhaps it can be put together from her other rules in some complicated way, and then she would have to accept Ben's rule after all. Nobody has found such a program, but this does not mean anything.

This is the same question as with the parallel lines, says Cleo. She needs a model in which all her rules hold, and Ben's rule does not. Then she would know that there is no such program, and she could stop looking for it. You will not find this model, says Ben. A statement is true or it is false, and in both cases "$$P$$ or not $$P$$" is true. The Skeptic agrees with him for once. As long as you have only these two values, he says, Ben's rule holds in every world that you can think of.

Then I need more than two values, says Cleo. In her book, a statement only counts as proved if a machine can find out that it is true. So her model has to show what a machine can find out, and what it cannot. She takes a simple example, and draws a line with a small ball on it. Let $$P$$ be the statement "the ball is to the right of $$0$$". Ben looks at the drawing, and he wants to say whether $$P$$ is true. But Cleo's machine cannot look at the drawing, and nobody tells it where the ball is. It can only measure the position, and every measurement has a small error. So it never gets an exact number. It only learns, for example, that the ball lies somewhere between $$-0.1$$ and $$0.3$$. Then it can measure again, more accurately, and it may repeat this as often as it likes.

If the ball is to the right of $$0$$, then at some point the machine finds out, for example, that the ball lies between $$0.05$$ and $$0.09$$. Now it can confirm $$P$$, although it still does not know the exact position. If the ball is to the left of $$0$$, then in the same way it can confirm "not $$P$$" at some point.

And if the ball lies exactly at $$0$$, asks the Skeptic. He is thinking of the triangle, where they could never be sure that the sum is exactly $$180$$ degrees. Then the machine will measure forever, says Cleo. It learns that the ball lies between $$-0.1$$ and $$0.1$$, and later that it lies between $$-0.001$$ and $$0.001$$. But however accurate the measurement is, the ball could still be a little to the right of $$0$$, or a little to the left. So the machine can confirm neither $$P$$ nor "not $$P$$".

So for every statement, Cleo asks **where** the ball has to be, so that the machine can confirm the statement. The answer is a region on the line. For $$P$$, this is everything to the right of $$0$$. For "not $$P$$", it is everything to the left of $$0$$. In order to confirm "$$P$$ or not $$P$$", the machine has to say which case it is. If the ball is on the right, it can say at some point that it is the first case, and if the ball is on the left, that it is the second case. But if the ball is at the point $$0$$, it can never say which case it is, and so there is a gap in the region (Figure 10).

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/10.png" alt="Figure 10: &quot;P or not P&quot; cannot be confirmed at the point 0" loading="lazy">
  <figcaption>Figure 10: &quot;P or not P&quot; cannot be confirmed at the point 0</figcaption>
</figure>

In Ben's circle, the word "line" got a new meaning, and now the word "true" gets one, says Ada. A statement is true in Cleo's world if the machine can confirm it wherever the ball lies, and so its region has to be the whole line. The Clerk reads out Cleo's rules one after another, and they check them as they have checked the axioms of geometry. A rule never leads from true statements to one that is not true. But the region of "$$P$$ or not $$P$$" has a gap, and so this statement is not true. It cannot be proved with Cleo's rules, and there is no decision program.

So "$$P$$ or not $$P$$" is false, says Ben, and he does not like this at all. This does not follow, says Ada. Cleo's rules also hold for the two values with which Ben had begun, and there "$$P$$ or not $$P$$" is true. So these rules cannot refute it either, and such a statement is called **undecidable**. Ben's rules only hold for the two values. Cleo's rules can prove less, but for the same reason they have more models (Figure 11).

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/11.png" alt="Figure 11: Fewer rules prove less, but they have more models" loading="lazy">
  <figcaption>Figure 11: Fewer rules prove less, but they have more models</figcaption>
</figure>

About the opposite, which is "not ($$P$$ or not $$P$$)", Cleo knows even more. She can refute it with her own rules, without any model. Suppose that the opposite holds. If $$P$$ were true, then "$$P$$ or not $$P$$" would be true, because it would be the first case, and this contradicts the opposite. So $$P$$ cannot be true, and this is just what "not $$P$$" says. But then "$$P$$ or not $$P$$" is true after all, because it is the second case, and this is a contradiction again. So the opposite is impossible in every model. With the ball, for example, it would mean that the ball is on the left and on the right at the same time.

Then I have won, says Ben. If the opposite is impossible, then "$$P$$ or not $$P$$" is true. Cleo does not allow this last step. She has proved "not not ($$P$$ or not $$P$$)", and in her book this says less than "$$P$$ or not $$P$$", because it does not say which case it is. It is the same with Ben's two numbers. From his proof, she can learn that it is impossible that there are no such numbers, and she accepts this. But she still does not have the numbers.

The Skeptic concludes that nobody can ever use "$$P$$ or not $$P$$" in Cleo's book. Cleo answers that she can use it whenever she can say which case it is. Is $$91$$ a prime number, or is it not? Her machine divides $$91$$ by $$2$$, by $$3$$ and so on, and it finds that $$91=7\cdot13$$. So it is the second case, and she can find this out for every other number too. She only refuses to have a rule for **all** statements, because often nobody can say which case it is.

Ben would like to have his proofs checked by a computer too, and for this he needs Cleo's book. So he wants to write his rule into it as an axiom. The Skeptic warns him that the book will break if he adds something that Cleo cannot prove. The book will not break, says Ada. There is also a model of the whole type theory in which the rule holds, and so it does not lead to a contradiction. Many people who work with Lean add it in this way.

But then you have to pay for it, says Cleo to Ben. With the axiom, there is a name for the decision program, but nobody has written this program. When the machine arrives at the name, it stops, and it does not know what to do next. This is the same place at which the two numbers were lost.

Ben does not need the numbers, and Cleo does. But this is no reason for a dispute any more. If Ben shows her a proof, they only have to check whether his rule has been used in it. If it has not been used, Cleo accepts the proof and lets it run as a program. If it has been used, both of them know at which place the program may stop. The Skeptic has to cross out his sentence.

## Is there only one kind of number?

Now there are two books of geometry and two books of logic, says Ben, and he can accept this. But at least nobody disagrees about the natural numbers. Even Cleo's computer counts in the same way as everybody else. He asks his friends to count the chairs around the table. Ada, Cleo and the Skeptic all find that there are five. The Clerk counts them twice, and he finds five both times. Ben is content with this result. He says that nobody has ever come home from the market with a different kind of seven, and that there is only one kind of natural number, namely $$0$$, $$1$$, $$2$$, $$3$$ and so on.

The Skeptic answers that he has a natural number which is missing in Ben's list. He calls it $$c$$, and he says that it is greater than every number in the list. Ben is sure that such a number is impossible. But when the Skeptic asks him for a proof, Ben does not know how to begin.

Cleo proposes a method. They can write $$c$$ into the book of natural numbers, as if it existed, and then look for a contradiction. If they find a contradiction, then $$c$$ is impossible in every model of the book. Ben likes this idea, and he asks the Clerk for the book of natural numbers. The Clerk has a thin book and a thick book, and he wants to know which of them Ben needs. Ben thinks that the thin book is enough for such a simple question. On its cover it says "The natural numbers: a **first-order theory**". The Clerk opens it on the table (Figure 12). The Skeptic reads the page and smiles, but he does not say anything.

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/12.png" alt="Figure 12: The thin book of natural numbers" loading="lazy">
  <figcaption>Figure 12: The thin book of natural numbers</figcaption>
</figure>

Then the Skeptic dictates his axioms to the Clerk. The first axiom says that there is a number $$c$$. After this, he needs an axiom for every number in Ben's list, which says that $$c$$ is greater than this number. Ben objects that there are infinitely many of them, and that they do not fit into a book. The Skeptic knows a way to write them in a single line. He asks the Clerk to write "$$c$$ is greater than", and to leave an empty place behind it. Whenever a number from Ben's list is put into the empty place, the result counts as an axiom. A line with such an empty place is called an **axiom scheme**. Ben asks the Clerk whether this is allowed. The Clerk finds that the thin book already contains a line with an empty place, and so he accepts the new one.

Now Ben sets to work. He wants to use the new axioms, first a few and then more and more, until they contradict the rest of the book. But after the first hundred axioms, $$c$$ could still be $$101$$, and after the first thousand it could be $$1001$$. Ben soon sees that he will not get anywhere in this way, because there is always a number that is large enough. So he puts the axioms aside, and he attacks $$c$$ itself.

His first argument is that $$c$$ is greater than every number. Because $$c$$ is a number too, $$c$$ would have to be greater than itself, and this is impossible. The Skeptic replies that Ben has not read the axioms carefully. They only say that $$c$$ is greater than the numbers in Ben's list, and $$c$$ is not in this list. There are also numbers that are greater than $$c$$, for example $$c+1$$.

Then Ben argues that a number which is not in his list is not a natural number. He begins with $$0$$, he adds $$1$$ again and again, and in this way he gets all the natural numbers. The Skeptic turns to the Clerk, and asks him what the thin book says about this. The Clerk reads out that $$0$$ is a number, and that $$n+1$$ is a number if $$n$$ is a number. The Skeptic asks him whether the book also says that there are no other numbers. The Clerk looks for such a line, and he does not find it.

Ben reads the page again, and he comes to the line with the empty place. It says that if there are numbers with the property "…", then there is a smallest number with this property. This is what Ben needs for his best argument. He looks at all the numbers that he cannot reach by counting, and he takes the smallest of them. The number just before it can be reached by counting. But then Ben only has to count a single step further, and he reaches the smallest number as well (Figure 13). This is a contradiction, and Ben is sure that he has won.

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/13.png" alt="Figure 13: Ben's best argument: a step back, and a step forward" loading="lazy">
  <figcaption>Figure 13: Ben's best argument: a step back, and a step forward</figcaption>
</figure>

The Skeptic asks Ben to write his property into the empty place, so that the Clerk can check it. The thin book has signs for $$0$$ and $$1$$, for adding and multiplying, for comparing two numbers, and for the words of logic. With these signs, Ben has to say that a number cannot be reached by counting. He writes that the number is not $$0$$, and not $$1$$, and not $$2$$, and then he notices that he will never be finished. So he tries it in another way. He writes that nobody gets this number by beginning with $$0$$ and adding $$1$$ finitely many times. But the Clerk does not find a sign for "finitely many times" in the book.

Cleo wants to help Ben, and she thinks about a program that looks for the contradiction. But then she sees that this program would never stop. She explains to Ben that a contradiction needs a proof, and that every proof has a last line. So a proof can use only finitely many of the Skeptic's axioms. And Ben has seen himself that for finitely many of them, $$c$$ can be an ordinary number (Figure 14). So there is no contradiction, and then the completeness theorem says that there is a model, a world of the thin book with a number like $$c$$. In this world, Ben's list is followed by numbers that he can never reach by counting.

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/14.png" alt="Figure 14: Every proof uses only finitely many of the axioms" loading="lazy">
  <figcaption>Figure 14: Every proof uses only finitely many of the axioms</figcaption>
</figure>

Ada compares the two lines that Ben could not write down, and she notices that they have something in common. The thin book can speak about every single number, but not about a whole collection of numbers. This is what the word "first-order" on the cover means. But Ben needs a collection. He wants to say that a number cannot be reached by counting, and this means that it does not belong to the collection of all the numbers in his list. Ada finds that his argument is good, and that he only needs a book in which he can write it down. She asks the Clerk whether the thick book has signs for collections of numbers. The Clerk shows them the cover, and there it says "The natural numbers: a **second-order theory**". He opens the book, and it has these signs.

With these signs, Ben can write down his property, and the Clerk accepts it. Ben takes the smallest number that he cannot reach by counting, he goes a step back and a step forward, and there is his contradiction. So in the thick book $$c$$ is impossible, and the numbers in Ben's list are the only model. The Clerk puts his stamp on the proof, and Ben is very happy.

The Skeptic admits that there is no place for $$c$$ in the thick book. But in the thin book nothing has changed, and there his axioms are still allowed. So each of them has a book in which he is right. Ben answers that from now on he will only use the thick book, and then nobody has to talk about $$c$$ any more.

The Skeptic warns him that the thick book has its price. He reminds him of what they discussed [a few days ago]({% post_url 2026-12-25-godels-incompleteness-theorems %}). Whatever rules the Clerk uses, some true statements about the natural numbers will never have a proof. With the thin book, they can at least see why there is no proof, because such a statement is false in some other world, a world with a number like $$c$$. With the thick book, there is no other world to look at. The statement is true in the only world there is, and still the Clerk cannot prove it (Figure 15).

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/15.png" alt="Figure 15: Ben has to choose between the two books" loading="lazy">
  <figcaption>Figure 15: Ben has to choose between the two books</figcaption>
</figure>

The Skeptic asks Ben whether he still wants to have the thick book. Ben does not have to think about it for long. There is only one kind of natural number, he says, and so he takes the book that says so, even if the Clerk cannot prove everything in it. He gives the thin book back.

## Where are the models written down?

The Skeptic has one more question about the thick book. Ben has won because this book can speak about collections of numbers. But which collections are there? The Skeptic asks the Clerk to read out what the thick book says about this. The Clerk finds only a few lines, and for everything else he has to open another book, the book of sets.

So Ben's only world is described in another book, says the Skeptic. This does not worry Ben. He could count long before he saw any of these books, he says, and he does not need them to tell him which numbers there are. He only needs the thick book to keep $$c$$ out.

But the Skeptic looks through his notebook, and he notices that it has been like this every time. Ben has explained what a point and a line are inside the circle, and for this he has used the ordinary geometry of the plane. The regions on the line and the world with the number $$c$$ have been described with sets (Figure 16). But suppose that somebody finds a contradiction in one of these books. Then everything can be proved with it, and the model is worth nothing. The Skeptic writes:

> A model only helps if there is no contradiction in the book in which it is described.

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/16.png" alt="Figure 16: Every model is described in another book" loading="lazy">
  <figcaption>Figure 16: Every model is described in another book</figcaption>
</figure>

Ada finds that this is true, and she does not want him to cross it out. But she shows him what the circle is good for even so. Suppose that somebody finds a contradiction in the new geometry, with its many parallel lines. Then Ada can go through his proof line by line, and replace every word by its meaning inside the circle. Wherever he has written "line", for example, she writes "straight line across the circle". The result is a proof about the ordinary plane, and it ends with a contradiction too. So the new geometry cannot be worse than the old geometry, which people have used for more than two thousand years.

Cleo adds that the new geometry is no better either, because it is also possible to translate in the other direction. If the new geometry is taken in space, there is a curved surface on which all the axioms of the ordinary plane hold, including the axiom about parallel lines. So a contradiction in one of the two books always gives a contradiction in the other book.

The Skeptic finds that they have only moved the question from one book to the next, and that they have nothing in their hands. Ben counts what they have. Nobody has to look for a proof of the axiom about parallel lines any more. Nobody has to look for the decision program. And nobody has to look for a contradiction in the thin book with the number $$c$$, as long as the thin book itself is in order. All this is what the Skeptic had called impossible in the first sentence of his notebook.

It is late, and they begin to clear the table. Ben finds the proof about the triangle, which has been lying there all the time. Below the last line, he draws a triangle with straight sides, and next to it a triangle with curved sides. The Clerk asks him whether the two drawings belong to the proof. No, says Ben. Then the Clerk does not have to check them, and he puts the proof into the book of geometry.

## Appendix: the rules of logic for regions

In the article, the friends check Cleo's rules for the regions on the line, and here is how the words of logic have to be read. Every statement gets an open region of the line. A region is called open if it does not contain any of its boundary points. Around every point of an open region, there is a small interval that still belongs to the region. This is the reason why a measurement with a small error is enough to confirm the statement there.

- "$$A$$ and $$B$$" gets the points that lie in both regions.
- "$$A$$ or $$B$$" gets the points that lie in at least one of the two regions.
- "Not $$A$$" gets the largest open region that has no point in common with the region of $$A$$.
- "If $$A$$, then $$B$$" gets the largest open region in which every point of $$A$$ is also a point of $$B$$.

A statement holds in the model if its region is the whole line. Let us check the most important rule of logic. If $$A$$ holds, and "if $$A$$, then $$B$$" holds, then $$B$$ should hold as well. The region of $$A$$ is the whole line, and every point of $$A$$ is also a point of $$B$$. So the region of $$B$$ is the whole line too.

The article says that "not not $$A$$" is not the same as $$A$$ in this model. Here is an example with regions. Let $$A$$ be the statement whose region is the line without the point $$0$$. The largest open region that has nothing in common with it is empty, because a single point is not an open region. So "not $$A$$" gets the empty region, and "not not $$A$$" gets the whole line. But the region of $$A$$ is not the whole line.

In 1938, Alfred Tarski proved that the line is a perfect test for Cleo's logic. A statement that is built from letters such as $$P$$ and $$Q$$ with "and", "or", "not" and "if" has a proof in intuitionistic logic exactly if it holds for all the open regions of the line.

## Notes

- **The circle.** Inside the circle, the distance between two points $$A$$ and $$B$$ is defined with the help of the two ends of the line through them. It grows without limit when one of the points approaches the edge. With the steps in Figure 2, the part of the way that is left after $$n$$ steps is $$\frac{2}{3^n+1}$$. This becomes smaller and smaller, but it is never zero. The model is named after Eugenio Beltrami and Felix Klein.
- **The second map.** Both maps were already described by Beltrami. Each of them shows the same points and the same lines, and there is a formula that says where a point of the first map lies on the second map. In the units in which the distances are measured, the area of a triangle is proportional to the difference between $$180$$ degrees and the sum of its angles.
- **The plane inside the new geometry.** The curved surface is called a horosphere. It was described in the 1830s by Nikolai Lobachevsky and János Bolyai, long before Beltrami's model.
- **True in every model.** The way of making a model from names goes back to Leon Henkin in 1949. Gödel's own proof was different. The completeness theorem is about books in first-order logic, where "for every" may only refer to the things that the book is about. It does not contradict his incompleteness theorems, which are the subject of [another article]({% post_url 2026-12-25-godels-incompleteness-theorems %}). They say that some statements are neither proved nor disproved, and so they are true in some models and false in others.
- **The two numbers.** Since 1934, it has been known that $$\sqrt2^{\sqrt2}$$ is not rational, but the proof is much more difficult than Ben's. There is also a proof that Cleo accepts. It takes $$a=\sqrt2$$ and $$b=\log_2 9$$, and then $$a^b=3$$.
- **One statement and all statements.** For every single statement $$P$$, there is a proof of "not not ($$P$$ or not $$P$$)" with Cleo's rules. The law of excluded middle says something about all statements at once, and this is a different matter. In the model with the ball, every point of the line is the boundary of some region. So at every point there is a statement for which the machine cannot say which case it is, and there the law for all statements together can even be refuted.
- **Regions and type theory.** In the article, the friends only check the rules of logic. But the whole type theory has models of this kind too, and the law of excluded middle does not hold in them.
- **Stuck machines.** What happens when a machine arrives at an axiom without instructions is the subject of the second part of [Introduction to Type Theory]({% post_url 2026-12-25-type-theory-2-cubical-type-theory %}).
- **The thin book and the thick book.** In first-order logic, "for every" can only speak about numbers. In second-order logic, "for every" can also speak about collections of numbers. The completeness theorem holds for first-order logic, and it does not hold for second-order logic. In both books, Ben's law of excluded middle is one of the rules. That the thin book has models with numbers like $$c$$ was shown by Thoralf Skolem in 1934.

## References

- Eugenio Beltrami, *Saggio di interpretazione della geometria non-euclidea*, 1868
- Thoralf Skolem, *Über die Nicht-charakterisierbarkeit der Zahlenreihe mittels endlich oder abzählbar unendlich vieler Aussagen mit ausschliesslich Zahlenvariablen*, 1934
- Alfred Tarski, *Der Aussagenkalkül und die Topologie*, 1938
- Per Martin-Löf, *Intuitionistic Type Theory*, 1984
