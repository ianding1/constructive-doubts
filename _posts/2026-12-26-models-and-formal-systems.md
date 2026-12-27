---
layout: post
title: "Models and Formal Systems"
subtitle: "If a proof can be checked without knowing what it means, why ask what it means?"
description: "A dialogue about what models are for: the parallel axiom, the law of excluded middle and the lambda calculus."
date: 2026-12-26 10:00:00 -0800
tags: [mathematics]
featured: true
---
Ada, Ben and Cleo are sitting around a table and talking about a triangle. Two of its sides are equally long, and they want to prove that the two angles at the third side are equal too. After some time they have written down a proof, and they give it to the Clerk, who checks such things.

The Clerk has a book of geometry. It contains **axioms**, which are statements that one accepts without a proof, and rules, which say how one may obtain a new statement from earlier ones. A book of this kind is called a **formal system**. The Clerk compares every line of the proof with his book, and he puts a stamp on it.

Ben asks him which triangle he was thinking of. The Clerk does not understand the question. The signs on the paper agree with the signs in the book, and he does not have to know what the word "triangle" stands for, or the word "point".

The Skeptic is sitting at the table too. What does the Clerk do with a statement that has no proof, he asks. The Clerk answers that he can only check what somebody gives him. So if nobody brings a proof, says the Skeptic, we do not know whether there is none, or whether people have not searched long enough. There are infinitely many ways to write down a list of statements, and nobody can look through all of them. He opens his notebook and writes:

> Nobody can know that a statement cannot be proved.

<!--more-->

## Can one know that there is no proof?

The Skeptic has a famous example. In the book of geometry there is an axiom about parallel lines. It says that for every line $$g$$, and for every point $$P$$ that is not on it, there is exactly one line through $$P$$ that never meets $$g$$ (Figure 1).

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/1.png" alt="Figure 1: The axiom about parallel lines" loading="lazy">
  <figcaption>Figure 1: The axiom about parallel lines</figcaption>
</figure>

This axiom is longer than the others, and for about two thousand years many people thought that it was not necessary. They tried to prove it from the other axioms, and nobody succeeded. They had searched for a very long time, says the Skeptic, and they still did not know whether there was a proof.

Cleo proposes to give the work to a computer. A program could write down all the proofs one after another, first the short ones and then the longer ones, and it stops when it finds a proof of this axiom. And if there is none, asks the Skeptic. Then the program runs and runs, and after a thousand years you will know as much as today. Cleo has to admit that her program cannot give this answer.

Ada does not want to look at the proofs at all. The Clerk does not have to know what the words "point" and "line" stand for, she says. So one could give them another meaning, and he would accept the same proofs. She proposes to look for a meaning for which all the other axioms are true, and the axiom about parallel lines is false.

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

Ada does not see why the book should be about one thing only. If a proof were good for one world only, she says, one would have to write it again for the next one. She takes the proof that the Clerk has stamped, about the triangle with two sides of the same length. It is short. One turns the triangle over, and compares it with the one that one had before. The left side and the right side have changed places, but they are equally long, and the angle between them is the same. So the turned triangle fits exactly on the old one, and each of the two angles lies on the other. In this proof, nothing is said about parallel lines. So the result holds in the plane, and it also holds inside the circle, and Ada draws a triangle of this kind there too. The proof was written only once, and it is correct for both of them (Figure 4).

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/4.png" alt="Figure 4: What has been proved holds in every model" loading="lazy">
  <figcaption>Figure 4: What has been proved holds in every model</figcaption>
</figure>

The Skeptic wants to see this with his own eyes. He puts a protractor on the triangle inside the circle. Of the two angles that should be equal, one has $$68$$ degrees, he says, and the other one has $$43$$ degrees. And together with the third angle, which has $$69$$ degrees, they add up to $$180$$ degrees, as in every ordinary triangle. So either the proof is wrong, or the circle is not a model.

You have measured the angles on the paper, says Ben. Inside the circle, one cannot measure distances with a ruler, and with the angles it is the same. Near the edge every step looks shorter, and a step towards the edge looks even shorter than a step to the side. So the drawing is pressed together there, more in one direction than in the other, and the angles are distorted.

Then show me a drawing in which I can measure the angles, says the Skeptic. Cleo calculates one with her computer. It is like a map of the Earth, she says. On a flat sheet of paper one cannot show everything correctly, and so there are different maps for different purposes. Ben's map shows the lines straight, and the angles wrong. For the second map, she moves every point towards the middle, in such a way that all the angles are correct. Then the lines become curves (Figure 5). This map is well known, and Henri Poincaré used it in the 1880s. The Skeptic puts his protractor on it. The two angles are equal, and each of them has $$36$$ degrees.

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/5.png" alt="Figure 5: The same triangle on two maps of the same world" loading="lazy">
  <figcaption>Figure 5: The same triangle on two maps of the same world</figcaption>
</figure>

So the book is about everything in which its axioms hold, says Ada. She does not need to know which of these worlds somebody is thinking of. If we prove something, we know it for all the models at once, also for those that nobody has thought of yet.

The Skeptic is not satisfied. Whatever has a proof is true in all the models, he says. But there may also be a statement that is true in all the models and has no proof, and then neither a proof nor a model would help us.

He believes that he has found such a statement. He takes a very small book. It is about people, and its only axiom says that everybody knows somebody. His statement is "somebody knows himself". This is true wherever one looks, he says, because every person knows himself. But the book does not say so, and he does not see how one could prove it from this axiom. So here is a statement that is true in all the models, and it has no proof.

It has no proof, says Cleo, but it is not true in all the models. She will make a world in which it is false. She begins with one person, and she calls her Anna. By the axiom, Anna knows somebody. Cleo decides that it is not Anna herself, and so she needs a second person, whom she calls Bea. Bea has to know somebody too, and Cleo decides that it is Anna. Now nobody else is needed (Figure 6). Everybody in this world knows somebody, as the axiom demands, and nobody knows himself.

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/6.png" alt="Figure 6: A world in which the axiom is true and the statement is false" loading="lazy">
  <figcaption>Figure 6: A world in which the axiom is true and the statement is false</figcaption>
</figure>

But every real person knows himself, says the Skeptic, and Anna and Bea are only two names. If this is important to you, says Ada, you have to write it into the book. The axiom only says that everybody knows somebody, and in Cleo's world this is true. So it is a model, and the Skeptic has to look for another statement.

He tries it with a larger book. This time Cleo may come to a contradiction, he says, whatever she decides. Then I have a proof, says Cleo. If every attempt to make such a world leads to a contradiction, then the statement has to be true whenever the axioms are true, and the steps to the contradiction show why. So she always gets one of the two, a proof of the statement or a world in which it is false.

Or you will need more and more names, says the Skeptic, and you will never be finished. This is a difficulty that Cleo cannot remove, because often one really needs infinitely many names. But in 1929, Kurt Gödel proved that there is always a proof or such a world, at least for books that are written in the usual language of logic. This is called the **completeness theorem**. So it does not matter that Cleo cannot write down all the names herself.

So the statement that the Skeptic was looking for does not exist. If a statement is true in every model, then there is a proof of it (Figure 7).

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/7.png" alt="Figure 7: A proof and a model answer opposite questions" loading="lazy">
  <figcaption>Figure 7: A proof and a model answer opposite questions</figcaption>
</figure>

But the Skeptic has not finished. Ada is content with many worlds, he says, but there is only one space around us, and it cannot be like the plane and like the inside of the circle at the same time. Which of the two is it? The book does not say it.

This is the question that Ben finds important, and he wants to answer it by a measurement. With the axiom about parallel lines, one can prove that the three angles of a triangle add up to exactly $$180$$ degrees. Inside the circle, the sum is always smaller than $$180$$ degrees, if one measures the angles correctly. For the triangle of the Skeptic, it was $$60+36+36=132$$ degrees. And the larger a triangle is, the smaller is the sum. So one has to take a very large triangle, says Ben, and measure its angles. The book cannot tell us what we will find. But it tells us what we have to measure, and what the result will mean.

Every measurement has a small error, says the Skeptic. If the sum is clearly smaller than $$180$$ degrees, then you will find it out some day, when your instruments are good enough. But if it is exactly $$180$$ degrees, you will never be sure. Ben has to admit this.

But the Skeptic's sentence was a different one. He has said that nobody can know what the book is about, and now he has used the book himself, to say what one would find in each of the two cases. He crosses it out.

## Can people argue who use different rules?

Ben does not want to let the Skeptic have the last word about the triangle. Perhaps we can never find out whether the sum is exactly $$180$$ degrees, he says. But it is exactly $$180$$ degrees, or it is not. This much we know without any measurement. The Skeptic asks him which of the two it is. Ben does not know this, of course.

Then I cannot write it down in my book, says Cleo. Her proofs have to run on a computer, and so she uses a book of **type theory**, in which every proof is a program. If somebody proves "$$A$$ or $$B$$" to her, her program usually has to do one thing if $$A$$ is the case, and another thing if $$B$$ is the case. So the proof has to say which case it is. In her book, a statement is a type, and "$$A$$ or $$B$$" is the sum type $$A+B$$. An element of this type says either "it is the first case", and contains a proof of $$A$$, or it says "it is the second case", and contains a proof of $$B$$ (Figure 8). For "$$7$$ is even or $$7$$ is odd", for example, it is the second case, and one has to add a proof that $$7$$ is odd. So which case is it for your triangle, she asks Ben.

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

Ada finds that one can compare two books without deciding which of them is right. She puts the rules of logic next to each other. All the rules that Cleo uses are correct for Ben too, and only one of his rules is missing in her book. So whatever Cleo can prove, Ben has to accept, but not the other way round. His logic is called **classical logic**, and hers is called **intuitionistic logic**.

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

So "$$P$$ or not $$P$$" is false, says Ben, and he does not like this at all. This does not follow, says Ada. Cleo's rules also hold for the two values with which Ben had begun, and there "$$P$$ or not $$P$$" is true. So one cannot refute it with these rules either, and such a statement is called **undecidable**. Ben's rules only hold for the two values. With Cleo's rules one can prove less, but for the same reason they have more models (Figure 11).

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/11.png" alt="Figure 11: With fewer rules, one can prove less, but there are more models" loading="lazy">
  <figcaption>Figure 11: With fewer rules, one can prove less, but there are more models</figcaption>
</figure>

About the opposite, which is "not ($$P$$ or not $$P$$)", Cleo knows even more. She can refute it with her own rules, without any model. Suppose that the opposite holds. If $$P$$ were true, then "$$P$$ or not $$P$$" would be true, because it would be the first case, and this contradicts the opposite. So $$P$$ cannot be true, and this is just what "not $$P$$" says. But then "$$P$$ or not $$P$$" is true after all, because it is the second case, and this is a contradiction again. So the opposite is impossible in every model. With the ball, for example, it would mean that the ball is on the left and on the right at the same time.

Then I have won, says Ben. If the opposite is impossible, then "$$P$$ or not $$P$$" is true. Cleo does not allow this last step. She has proved "not not ($$P$$ or not $$P$$)", and in her book this says less than "$$P$$ or not $$P$$", because it does not say which case it is. It is the same with Ben's two numbers. From his proof, she can learn that it is impossible that there are no such numbers, and she accepts this. But she still does not have the numbers.

So in Cleo's book, one can never use "$$P$$ or not $$P$$", says the Skeptic. One can use it whenever one can say which case it is, says Cleo. Is $$91$$ a prime number, or is it not? Her machine divides $$91$$ by all the smaller numbers, and it finds that $$91=7\cdot13$$. So it is the second case, and she can find this out for every other number too. She only refuses to have a rule for **all** statements, because often nobody can say which case it is.

Ben would like to have his proofs checked by a computer too, and for this he needs Cleo's book. So he wants to write his rule into it as an axiom. The Skeptic warns him that the book will break if one adds something that Cleo cannot prove. The book will not break, says Ada. There is also a model of the whole type theory in which the rule holds, and so it does not lead to a contradiction. Many people who work with Lean add it in this way.

But then you have to pay for it, says Cleo to Ben. With the axiom, there is a name for the decision program, but nobody has written this program. When the machine arrives at the name, it stops, and it does not know what to do next. This is the same place at which the two numbers were lost.

Ben does not need the numbers, and Cleo does. But this is no reason for a dispute any more. If Ben shows her a proof, they only have to check whether his rule has been used in it. If it has not been used, Cleo accepts the proof and lets it run as a program. If it has been used, both of them know at which place the program may stop. The Skeptic has to cross out his sentence.

## Do all programs mean the same?

Cleo is content with her programs. Whenever a proof does not use Ben's rule, she lets it run, and she gets her result. But do you know what your programs mean, asks the Skeptic. He writes down two of them. For two numbers $$m$$ and $$n$$, the first program calculates $$m+n$$, and the second one calculates $$n+m$$. They look different, but they do the same. So one cannot see from the text of a program what it means. Then how does Cleo know that there are two programs at all that mean different things? Perhaps all of them mean the same, and only their texts are different.

Cleo does not believe this, and she wants to prove that it is wrong. She asks the Clerk for a thin book, which was written by Alonzo Church in the 1930s. It is called the **lambda calculus**. Everything that a computer can calculate can be written in it, and it has rules which say when two programs are equal. The Skeptic knows this book. Church had written another one before, he says, and in 1935 his students Stephen Kleene and Barkley Rosser found a contradiction in it. In that book one could prove that **all** programs are equal. How do you know that this cannot happen with the thin book?

By now everybody at the table knows what Cleo needs. She needs a model of the thin book in which there are programs that stand for different things. Then one cannot prove that all programs are equal.

The thin book speaks only of functions, and a program is written down as a recipe for a function. "$$\lambda x.\,x$$" means "take $$x$$, and give back $$x$$". The most important rule says that one may carry out a recipe, by putting the given thing in the place of $$x$$. In this book there is nothing else, and so the thing that one gives to a function is a function too, and the result is again a function. One may even give a function to itself. The recipe "$$\lambda x.\,x\,x$$" means "take $$x$$, and apply it to itself".

Then it is easy, says Cleo. Every program stands for the function that it calculates. The programs for $$m+n$$ and $$n+m$$ stand for the same function, and other programs stand for other functions. She only has to take a collection of things, and all the functions that give back a thing for every thing. The Skeptic has been waiting for this. In the thin book, the functions are the things, he says. So Cleo needs a collection in which there are not more functions than things. He takes a collection with only two things, $$a$$ and $$b$$. A function has to say what it gives back for $$a$$, and what it gives back for $$b$$. There are two possibilities for each of them, and so there are four functions. But there are only two things (Figure 12).

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/12.png" alt="Figure 12: Two things, but four functions" loading="lazy">
  <figcaption>Figure 12: Two things, but four functions</figcaption>
</figure>

Then take infinitely many things, says Ben. This does not help you, says the Skeptic, and he uses an argument by Georg Cantor. Suppose that every function is one of the things, and let $$a$$ and $$b$$ be two different things. Then there is a function $$d$$ that works in the following way. If one gives it a thing $$x$$, it applies $$x$$ to itself. If the result is $$a$$, then $$d$$ gives back $$b$$. If the result is something else, then $$d$$ gives back $$a$$. So $$d$$ applied to $$x$$ is always different from $$x$$ applied to itself. But $$d$$ is one of the things too, and so one may give $$d$$ to itself. Then $$d$$ applied to $$d$$ would have to be different from $$d$$ applied to $$d$$, and this is impossible.

Nobody can find a mistake in this. The argument needs two different things $$a$$ and $$b$$, and so there is only one way out. If the collection contains a single thing, then there is a single function, and the thin book has a model. But in this model, all the programs mean the same. This is what I have said, says the Skeptic, and he writes:

> There is no model in which Cleo's programs mean different things.

Cleo is surprised that something impossible should happen when one gives a function to itself, because she does this quite often. She has a program that counts the letters in a text. A program is a text too, and so she can let it count its own letters, and it gives her a number.

So she wants to see what her machine does with the function of the Skeptic. She writes $$d$$ as a program, and gives it to itself. The program has to apply $$d$$ to $$d$$, and to wait for the result, before it can give back $$a$$ or $$b$$. But in order to get this result, it has to apply $$d$$ to $$d$$ again, and to wait again. So it waits forever, and nothing ever comes out (Figure 13). The machine never arrives at a contradiction.

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/13.png" alt="Figure 13: The machine for d waits for itself, and nothing comes out" loading="lazy">
  <figcaption>Figure 13: The machine for d waits for itself, and nothing comes out</figcaption>
</figure>

Then your program is not a function, says the Skeptic, because for one of the things it gives back nothing. Cleo is not disturbed by this. This happens to programs all the time, she says, and one only has to count it as one more possible result. Let us call it "nothing has come out yet". For $$d$$ applied to $$d$$ the result is "nothing has come out yet", and there is no contradiction in this.

But then I can repair my function, says the Skeptic. If nothing comes out, the new $$d$$ should give back $$a$$. Now its result is always different again. Try to write this program, says Cleo. It waits for a result, and up to now nothing has come out. Should it give back $$a$$? Perhaps the result comes in the next moment. The machine can see that nothing has come out **until now**, but it can never see that nothing will come out at all. So there is no such program.

The Skeptic has used a function that no machine can follow, says Ada. But the thin book contains only recipes, and so Cleo does not need all the functions for her model. She only needs those that a machine can follow, and Ada tries to say which ones they are. A machine reads its input piece by piece, and it writes its output piece by piece. When it writes something, it has only read a finite piece of the input, and it cannot take back what it has written, whatever comes later (Figure 14). A function of this kind is called **continuous**.

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/14.png" alt="Figure 14: A finite piece of the output depends only on a finite piece of the input" loading="lazy">
  <figcaption>Figure 14: A finite piece of the output depends only on a finite piece of the input</figcaption>
</figure>

There are still infinitely many of these functions, says the Skeptic. You have shown that my argument does not work for them. But you have not shown that there is a collection in which they are the things. Cleo has to admit this, and she cannot make such a collection herself. But she has read about somebody who could. In 1969, Dana Scott had the same doubts as the Skeptic, she says, and in November of that year he found a collection of this kind. Scott began with a few things, and "nothing has come out yet" was one of them. Then he took all the continuous functions on these things, then all the continuous functions on these functions, and so on, and he put all the steps together. The result is a collection $$D$$ in which every thing corresponds to a continuous function from $$D$$ to $$D$$, and every such function corresponds to one of the things.

So a program does stand for a function, says Ben, only one must not allow all the functions. Cleo recognizes something else. When she measured the position of the ball, a region contained all the positions for which the machine can confirm something after some time. Now she takes a finite piece of the output, and looks at all the inputs for which the machine writes this piece after some time. This is a region of the same kind. These regions are called the **Scott topology**, and one can say with them exactly what "continuous" means.

And do all my programs mean the same, asks Cleo. In $$D$$, the recipes "$$\lambda x.\,x$$" and "$$\lambda x.\,x\,x$$" stand for different things. So one cannot prove in the thin book that they are equal, and what had happened with Church's first book cannot happen here. If two programs stand for different things in $$D$$, then nobody has to search for a proof that they are equal. The Skeptic crosses out his sentence.

## Where are the models written down?

The Skeptic looks through his notebook. Four sentences are crossed out, and almost every time somebody had found a model. So now he looks at the models themselves.

Ben has explained what a point and a line are inside the circle, he says. For this he has used the ordinary geometry of the plane. But suppose that somebody finds a contradiction in the geometry of the plane. Then one can prove everything with it, also that the axioms hold inside the circle, and Ben's model is worth nothing. The regions on the line and Scott's collection have been described with sets, and so they need the book of sets in the same way (Figure 15). The Skeptic writes:

> A model only helps if there is no contradiction in the book in which it is described.

<figure>
  <img src="{{ site.baseurl }}/images/posts/models/15.png" alt="Figure 15: Every model is described in another book" loading="lazy">
  <figcaption>Figure 15: Every model is described in another book</figcaption>
</figure>

This is true, says Ada, and she does not want him to cross it out. But she shows him what one gets from the circle even so. Suppose that somebody finds a contradiction in the new geometry, with its many parallel lines. Then one can go through his proof line by line, and replace every word by its meaning inside the circle. Wherever he has written "line", for example, one writes "straight line across the circle". The result is a proof about the ordinary plane, and it ends with a contradiction too. So the new geometry cannot be worse than the old one, which people have used for more than two thousand years.

And it is no better either, says Cleo, because one can also translate in the other direction. If one takes the new geometry in space, there is a curved surface on which all the axioms of the ordinary plane hold, including the one about parallel lines. So a contradiction in one of the two books always gives a contradiction in the other one.

Then you have only moved the question from one book to the next, says the Skeptic, and you have nothing in your hands. Ben counts what they have. Nobody has to look for a proof of the axiom about parallel lines any more. Nobody has to look for the decision program. And if two programs stand for different things in Scott's collection, nobody has to look for a proof that they are equal. This is what the Skeptic had called impossible in the first sentence of his notebook.

It is late, and they begin to clear the table. Ben finds the proof about the triangle, which has been lying there all the time. Below the last line, he draws a triangle with straight sides, and next to it one with curved sides. The Clerk asks him whether the two drawings belong to the proof. No, says Ben. Then the Clerk does not have to check them, and he puts the proof into the book of geometry.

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
- **The second map.** Both maps were already described by Beltrami. Each of them shows the same points and the same lines, and one can calculate from one map where a point lies on the other. In the units in which the distances are measured, the area of a triangle is proportional to the difference between $$180$$ degrees and the sum of its angles.
- **The plane inside the new geometry.** The curved surface is called a horosphere. It was described in the 1830s by Nikolai Lobachevsky and János Bolyai, long before Beltrami's model.
- **True in every model.** The way of making a model from names goes back to Leon Henkin in 1949. Gödel's own proof was different. The completeness theorem is about books in first-order logic, where "for every" may only refer to the things that the book is about. It does not contradict his incompleteness theorems, which are the subject of [another article]({% post_url 2026-12-25-godels-incompleteness-theorems %}). They say that some statements are neither proved nor disproved, and so they are true in some models and false in others.
- **The two numbers.** Since 1934, it has been known that $$\sqrt2^{\sqrt2}$$ is not rational, but the proof is much more difficult than Ben's. There is also a proof that Cleo accepts. One takes $$a=\sqrt2$$ and $$b=\log_2 9$$, and then $$a^b=3$$.
- **One statement and all statements.** For every single statement $$P$$, one can prove "not not ($$P$$ or not $$P$$)" with Cleo's rules. The law of excluded middle says something about all statements at once, and this is a different matter. In the model with the ball, every point of the line is the boundary of some region. So at every point there is a statement for which the machine cannot say which case it is, and there the law for all statements together can even be refuted.
- **Stuck machines.** What happens when a machine arrives at an axiom without instructions is the subject of the second part of [Introduction to Type Theory]({% post_url 2026-12-25-type-theory-2-cubical-type-theory %}).
- **Continuous functions.** The collection $$D$$ is not made of texts that a machine reads from left to right. There, a "piece" is a finite amount of information about a function. A function is continuous if every finite amount of information about its result already follows from a finite amount of information about its input.
- **A model made of expressions.** One can also make a model of the lambda calculus from its own expressions, if one treats two expressions as the same whenever the book proves that they are equal. This shows that the book is not contradictory, because Church and Rosser proved in 1936 that not all expressions become equal. But it only repeats what the book says, and it does not explain what the functions are.

## References

- Eugenio Beltrami, *Saggio di interpretazione della geometria non-euclidea*, 1868
- Alfred Tarski, *Der Aussagenkalkül und die Topologie*, 1938
- Dana Scott, *Continuous Lattices*, 1972
- Dana Scott, *Lambda Calculus: Some Models, Some Philosophy*, 1980
- Per Martin-Löf, *Intuitionistic Type Theory*, 1984
