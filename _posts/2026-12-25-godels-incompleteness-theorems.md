---
layout: post
title: "Gödel’s Incompleteness Theorems and the Limits of Proof"
subtitle: "If a machine can check every proof, can every question be settled?"
description: "A dialogue that begins with a computer-checked proof of the Riemann hypothesis, and asks what Gödel’s two theorems say about proofs, and what they do not say."
date: 2026-12-25 14:00:00 -0800
tags: [mathematics]
featured: true
---
Three friends, Ada, Ben and Cleo, are sitting at a table with the Skeptic, and Cleo is reading out a list. It contains famous problems of mathematics that have been solved in the last few weeks with the help of AI. The Riemann hypothesis is on it, with a proof of about seventeen million lines. It is on the list a second time, because OpenAI soon found another proof, which is completely different and much shorter. The new method is called arithmetic tensor geometry, and it has also led to a proof of the *abc* conjecture.

Ben is not as pleased as she is. He has tried to read one of these proofs, and he gave up after the first page. He likes a proof when he can see why something is true, and here he does not see anything. Cleo says that nobody has to read them. They are written in the language of Lean, a computer program that goes through a proof line by line and checks it. Such a program is called a **theorem prover**.

For thousands of years, she says, mathematicians had to hope that nobody had made a mistake. This is over now. One machine writes the proofs, another machine checks them, and it is only a question of time until everything has been worked out. She makes a claim:

> With theorem provers, every question of mathematics can be settled.

The Skeptic opens his notebook, writes down the claim, and adds next to it that a proof is still owed.

At the same table sits the Clerk. He has several books of rules in front of him, and he checks proofs strictly by the book. When Ben asks him what he thinks about Lean, he says that it does the same work as he does, only faster.

<!--more-->

## What exactly was checked?

The Skeptic is still thinking about the seventeen million lines. Nobody has read them, he says, and nobody can say why the hypothesis is true. How can anybody be sure that there is no mistake in them? He writes his own sentence into the notebook:

> If nobody has understood a proof, nobody can know that it is correct.

Ben agrees with him, and he shows them a proof that everybody can understand. It is more than two thousand years old, and it is the first one in Euclid's book on geometry. Euclid constructs a triangle with three equal sides. He begins with two points $$A$$ and $$B$$, and draws a circle around $$A$$ that passes through $$B$$, and a circle around $$B$$ that passes through $$A$$. The circles meet in a point $$C$$, and $$A$$, $$B$$ and $$C$$ are the corners of the triangle (Figure 1). A look at the drawing is enough, says Ben, and everybody sees why it is true.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/1.png" alt="Figure 1: The first proof in Euclid's book" loading="lazy">
  <figcaption>Figure 1: The first proof in Euclid's book</figcaption>
</figure>

Here I know that the proof is correct, says the Skeptic, because I have understood it. But Cleo thinks that it is also possible to find this out without understanding the proof. The Skeptic would like to see how this is possible.

We have to write down everything that we use, says Ada, even the rules of reasoning. If nothing is left to the drawing or to common sense, the result is called a **formal system**. Then a proof can be checked mechanically, as Lean does it.

The friends turn to the Clerk, because this is exactly his work. He takes one of his books, the book of geometry, and reads out the first page to them. Every book of rules contains **axioms**, which are statements that are accepted without a proof, and it contains rules, which say how a new statement may be obtained from earlier ones. So a book of rules is the same as a formal system. A **proof** is a list of lines. Every line must be an axiom, or it must follow from earlier lines by one of the rules. The last line is the statement that has been proved.

Ben gives him Euclid's proof, and the Clerk writes it down as a list of this kind (Figure 2). The first two lines say that the two circles exist. He finds an axiom for this, which says that there is a circle around every point through every other point. The third line says that the circles meet in a point $$C$$. Here the Clerk stops, and asks for the reason. You can see it in the drawing, says Ben. The Clerk replies that there is nothing about drawings in his book. He turns the pages for a while, until he finds an axiom for this line too. Euclid had used it without mentioning it.

The rest is easy. $$C$$ lies on the circle around $$A$$, and all points on a circle have the same distance from its center, so $$AC=AB$$. In the same way, $$C$$ lies on the circle around $$B$$, so $$BC=AB$$. Finally, there is an axiom which says that two things are equal if they are both equal to a third one. This gives $$AC=BC$$, and so all three sides are equal.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/2.png" alt="Figure 2: Euclid's proof as a list of lines, with a reason for each of them" loading="lazy">
  <figcaption>Figure 2: Euclid's proof as a list of lines, with a reason for each of them</figcaption>
</figure>

Cleo asks the Clerk whether the proof is correct, and he says that it is, because there is a reason for every line. Then she asks him whether he has understood it. The Clerk answers that this is not his job. He does not even have to know what a circle is. He only compares the lines with the book.

So he knows that the proof is correct, and he has not understood it, says Cleo to the Skeptic. He was even more careful than we were. All of us had understood the proof, and none of us noticed that a reason was missing. The proof of the Riemann hypothesis is a list of the same kind. It is only much longer, and its book of rules is the one that is built into Lean. If he can check six lines in this way, a computer can check seventeen million.

The Skeptic has to admit this, and he crosses out his sentence. But Ben is not satisfied. Now I know that the proof is correct, he says, but I still do not know **why** the Riemann hypothesis is true. This is another question, says Cleo, and you may have to wait for the answer. People have begun to look for the ideas in the seventeen million lines, and to write versions that people can read.

The Skeptic has noticed a word. Ben says that the hypothesis is **true**, but the Clerk can only say that it is **proved**, which means that there is a reason for every line. He asks whether this is the same. Cleo does not see a difference. If the rules are good, she says, then everything that is proved is true.

The Skeptic asks her whether the Riemann hypothesis was true a year ago. Cleo says that it was, of course. It is about the prime numbers, and they have not changed since last year. Then the Skeptic asks her whether it was proved a year ago, and Cleo has to say no, because nobody had such a list of lines. So there is a difference, says the Skeptic. "True" says something about the numbers, and "proved" says something about a list of lines and a book of rules. A statement can be true, and still have no proof.

It had no proof **yet**, says Cleo. Now the Skeptic points to her claim, which is still the first line in his notebook. You have said that every question can be settled, he says. Then there must be a proof for everything that is true, even if nobody has found it yet. How do you know this?

## Cleo's plan

Cleo wants to show how every question can be settled. She would like to begin with the natural numbers $$0,1,2,3,\ldots$$ and with statements about their addition and multiplication. For example, "every even number greater than $$2$$ is the sum of two prime numbers" is such a statement, and nobody has proved it yet. It is true if it holds for all of these numbers, and false if there is a single exception. We do not know which of the two is the case, but it has to be one of them.

These statements do not need all the rules of Lean, she says. The Clerk has a much shorter book for them, the **book of arithmetic**. It contains only axioms about the natural numbers with addition and multiplication. He puts the book of geometry aside and takes this one out. They want to begin with it, and come back to Lean later.

Cleo's plan is to let a machine search for the proofs in this book. It goes through all possible lists of lines, first the short ones and then the longer ones, and checks each of them in the same way as the Clerk. Sooner or later, a list will turn up that is a proof of the statement, or a proof of the opposite. In the second case, we say that the statement is **disproved**. This may take a very long time, but Cleo is not in a hurry, and the machines of our time do not have to try everything blindly.

The Skeptic can see that every proof will turn up at some point. But the plan works only if there is a proof to be found. For every statement about numbers, there has to be a proof of the statement or a proof of its opposite in the book of arithmetic. A book of rules with this property is called **complete**. One of the two is always true, so in a complete book every true statement about numbers should have a proof.

Then I claim that it is complete, says Cleo, and she writes it down:

> The book of arithmetic is complete.

The Skeptic asks for a proof, and Cleo has to admit that she does not have one. She has only assumed it.

## A true statement without a proof

Then I have a statement for you, says the Skeptic, and it cannot have a proof in this book. He writes it down and calls it $$G$$:

> $$G$$ has no proof in the book of arithmetic.

Cleo asks him why it cannot have a proof. Suppose that it had one, says the Skeptic. Then $$G$$ would be false, because it says that it has none. So the book would have proved something false, and nobody wants to have such a book. So there is no proof of $$G$$, the Skeptic goes on, and this is exactly what $$G$$ says. Therefore $$G$$ is true, and the book cannot prove it.

Cleo does not accept this example. Her plan is about numbers, she says, and $$G$$ is about proofs. The Clerk looks for the word "proof" in the book of arithmetic, and he cannot find it. There are only numbers, addition and multiplication. So nobody can even write down $$G$$ in this book, says Cleo, and then it is no surprise that the book does not prove it.

## Is it a statement about numbers?

I can turn $$G$$ into a statement about numbers, says the Skeptic. He asks Cleo how a computer stores a text. Cleo says that it is stored as numbers. In the usual way of doing this, which is called **UTF-8**, the digit $$1$$ is stored as $$49$$, for example, and the plus sign as $$43$$.

Then we can write these numbers one after another, says the Skeptic, and every statement becomes a single long number (Figure 3). A proof is a list of lines, so it becomes a number too. Even the seventeen million lines about the Riemann hypothesis are one number in this sense, although it has a great many digits.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/3.png" alt="Figure 3: Every line in the book becomes a number" loading="lazy">
  <figcaption>Figure 3: Every line in the book becomes a number</figcaption>
</figure>

But a proof is not just any text, says Ben. Somebody has to check whether it is correct. The Clerk remarks that he does not have to understand the lines for this. He only compares signs, and he shows them the rule that he uses most often. When he has a line $$A$$ and a line $$A\to B$$, which means "if $$A$$, then $$B$$", he may write down the line $$B$$. For this he looks whether the second line really begins with $$A$$ and an arrow. Then he removes this beginning, and what is left is $$B$$.

The same can be done with the numbers, says the Skeptic. To cut a long number into two parts, one divides it by a power of ten. The remainder is the number of $$B$$. The other part has to be the number of $$A$$ followed by the number of the arrow (Figure 4). In the figure, $$B$$ has five signs with three digits each, and so the power of ten is $$10^{15}$$.

Ben asks what happens if $$B$$ is longer. The Skeptic replies that it is another power of ten in this case. The rule only says that **there is** a power of ten which cuts the line in the right place, and so the length of $$B$$ does not have to be known beforehand.

This calculation knows nothing about the meaning of the arrow, but the Clerk does not need the meaning either. The other rules can be turned into calculations in the same way. So if somebody asks whether a list of lines is a proof of a statement, this is a question about two numbers.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/4.png" alt="Figure 4: A rule of the book, applied to signs and to numbers" loading="lazy">
  <figcaption>Figure 4: A rule of the book, applied to signs and to numbers</figcaption>
</figure>

Ada wants to know whether the book can really express these calculations, since it has only addition and multiplication. For a division this is enough, says the Skeptic. That $$17$$ divided by $$5$$ is $$3$$ with the remainder $$2$$ can be written as $$17=5\times 3+2$$. But there is no sign for "power of ten" in the book, and a proof can have any number of lines. Both of these need an idea by Gödel, which is explained in the appendix. The result is a statement about two numbers $$p$$ and $$s$$. It says that $$p$$ is the number of a proof, and that this proof proves the statement with the number $$s$$. It is very long, but it contains nothing except numbers, addition, multiplication, and words such as "there is" and "for every".

Then the book can also say that a statement has a proof, says the Skeptic. It says that there is such a number $$p$$. And if there is no such number, the statement has no proof (Figure 5).

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/5.png" alt="Figure 5: What the Skeptic wants to say, and how the book of arithmetic says it" loading="lazy">
  <figcaption>Figure 5: What the Skeptic wants to say, and how the book of arithmetic says it</figcaption>
</figure>

Ada has one more objection. $$G$$ says about itself that it has no proof, so it would have to talk about its own number. But $$G$$ did not exist yet when the Skeptic began to write it down, so how could he know its number?

The Skeptic has expected this question. There is a trick for it, he says. $$G$$ does not contain its own number. It contains a recipe instead, which says: take a certain text, and put a certain number into it. Then it says that the statement which comes out of this recipe has no proof. The text and the number are chosen in such a way that the statement which comes out is $$G$$ itself. The appendix shows how this is done.

Ben is reminded of the old puzzle about the sentence "this sentence is false". If it is true, then it is false, and if it is false, then it is true. The Skeptic asks him to look more carefully. $$G$$ does not say that it is false. It says that it has no proof, and this is something different.

The Skeptic hands the finished line to the Clerk. The Clerk confirms that all the signs in it are in his book. He has not noticed that it is about proofs. For him, it is a statement about numbers like all the others.

Cleo still tries to save her plan. Perhaps the book does prove $$G$$ after all, she says. Then it would contain one false statement, and all the others could still be good. The Skeptic asks her to think it through. If $$G$$ had a proof, the Clerk could check it line by line. This checking is a calculation, and the book can carry out every calculation of this kind. So the book could also prove that $$G$$ has a proof, and this is the opposite of $$G$$ (Figure 6).

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/6.png" alt="Figure 6: What would happen if the book could prove G" loading="lazy">
  <figcaption>Figure 6: What would happen if the book could prove G</figcaption>
</figure>

They ask the Clerk what his book says about such a case. He looks it up, and reads out a rule. If a statement and its opposite have both been proved, one may write down any line. Then the book would prove every statement, whether it is true or not, says Ada, and it would be useless. A book in which this does not happen is called **consistent**. So if the book is consistent, there is no proof of $$G$$.

Then it may prove the opposite of $$G$$, says Cleo. The Skeptic shakes his head. The opposite of $$G$$ says that $$G$$ has a proof, and you know now that it has none. So the book would have proved something false about numbers. As long as the book does not do this, it can neither prove $$G$$ nor disprove it. Such a statement is called **undecidable** in this book.

The Skeptic crosses out Cleo's sentence. $$G$$ is a statement about numbers, it is true, and the book of arithmetic cannot prove it. So the book is not complete, and Cleo's plan does not work. If she gives $$G$$ to her machine, it goes through one list of lines after another, and it finds neither a proof of $$G$$ nor a proof of the opposite. It will never stop, and it will never give her an answer.

## Can the book be repaired?

The friends do not give up so quickly. You have only found a missing page, says Cleo to the Skeptic, and a missing page can be added. She writes a new sentence below the old one:

> The book of arithmetic becomes complete if the missing pages are added.

She begins with $$G$$. They know that it is true, so she takes a copy of the book of arithmetic and writes $$G$$ into it as a new axiom. Now $$G$$ has a proof, and this proof has only one line. What do you say now, she asks.

The Skeptic asks for the new book. $$G$$ says something only about the proofs in the old book, he says. But the new book has one more axiom, and so it has its own proofs. He makes a statement which says that it has no proof in the **new** book, and he calls it $$G_2$$. If the new book could prove $$G_2$$, it would contradict itself, for the same reason as before. So $$G_2$$ is true, and the new book cannot prove it.

Cleo adds $$G_2$$ as well, and the Skeptic comes back with $$G_3$$ (Figure 7). Ben remarks that they could go on like this without end, and each time there would be another page missing.

Then I will add all of them at once, says Cleo. She writes down a rule which says that $$G$$, $$G_2$$, $$G_3$$ and so on are all axioms. For any given line, the Clerk can find out whether it is one of these statements, so proofs can still be checked with this book. But the Skeptic remarks that this is again a book, and he writes down a statement for this one too.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/7.png" alt="Figure 7: Every new book has a statement of its own that it cannot prove" loading="lazy">
  <figcaption>Figure 7: Every new book has a statement of its own that it cannot prove</figcaption>
</figure>

Cleo asks whether this will ever come to an end. The Skeptic says that it will not, because his argument does not depend on what her axioms say. It uses only that proofs can be checked with the book, and that the book can talk about this checking. Whatever Cleo adds, this does not change. So he crosses out Cleo's sentence.

Now the Skeptic goes one step further. He writes a sentence of his own into the notebook, and reads it out to the friends:

> There is a true statement about numbers that no book can prove.

Cleo does not agree, and she asks him which statement it is. The Skeptic says that it is $$G$$. But Cleo reminds him that $$G$$ has a proof in her first new book, because it is an axiom there. So the Skeptic says that it is $$G_2$$. Then Cleo opens the next book and shows him that $$G_2$$ is an axiom in it. With $$G_3$$ it is the same. Whatever true statement the Skeptic names, the friends can always find a book that proves it, because they can write it into a book as an axiom.

So the Skeptic has to change his sentence. He has not found a single statement that no book can prove. He has found a statement for each of the books, and for another book it is another statement.

## Which books have a gap?

The Skeptic crosses out his sentence, and writes a new one below it:

> For every book of rules, there is a true statement about numbers that this book cannot prove.

Against this sentence, it does not help any more to write $$G$$ into the book as an axiom. But the friends still have doubts. So far they have seen only the book of arithmetic, and the books that Cleo made from it. How does the Skeptic know that it is so for **every** book?

The Skeptic says that he can repeat his argument for any book that they like. It has four steps:

1. I write down a statement $$G$$ in the book, which says that $$G$$ has no proof in this book.
2. Suppose that $$G$$ had a proof. Then this proof could be checked line by line, and the book could prove that $$G$$ has a proof.
3. This is the opposite of $$G$$. So the book would prove $$G$$ and also its opposite.
4. If this is impossible, then $$G$$ has no proof. This is what $$G$$ says, and so $$G$$ is true.

The friends look for a gap in these steps. If one of the steps fails for a certain book, then the Skeptic cannot use his argument there, and the book may be complete. After a while, each of them has found a gap, and each of them has written a book that makes use of it (Figure 8).

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/8.png" alt="Figure 8: Three books that are complete, and what is missing in each of them" loading="lazy">
  <figcaption>Figure 8: Three books that are complete, and what is missing in each of them</figcaption>
</figure>

Ben has found his gap in the last step. It works only if the book does not contradict itself, and so he has written a book that does. One of its axioms is $$0=1$$. From this contradiction every statement can be proved, and $$G$$ can be proved too. So no statement is undecidable in Ben's book. But it also proves that $$2+2=5$$, says the Skeptic. If a book proves everything, nobody learns anything from its proofs.

Ada has looked at the second step, where a proof has to be checked. For this, the Clerk must be able to recognize the axioms. On the first page of Ada's book it says: "Every true statement about numbers is an axiom." This book never contradicts itself, and every true statement has a proof in it, which consists of a single line.

The Skeptic asks her whether "every even number greater than $$2$$ is the sum of two prime numbers" is an axiom of this book. Ada says that it is an axiom if it is true. The Skeptic replies that this was what he wanted to find out from the book. So nobody can check a proof with it.

Cleo has thought about the first step. $$G$$ talks about proofs, and for this the rules had to be turned into calculations with addition and multiplication. So she has left out multiplication in her book. She has also found a method by which every statement in this book can be either proved or disproved. The Skeptic tries to write down $$G$$ in Cleo's book, and he does not succeed. With addition alone, he cannot describe how a proof is checked. But what else can one say in this book, he asks. Cleo can say that $$2+2=4$$, or that every number is even or odd. But she cannot multiply two arbitrary numbers, and so she cannot even say what a prime number is.

The friends have found three real gaps, and the Skeptic has to admit that the word "every" was too much. But your books are not of much use, he says. Ben's book proves everything, nobody can check a proof with Ada's book, and most of mathematics is missing in Cleo's book. As soon as a book is good enough for mathematics, $$G$$ comes back. Ben would like to know what "good enough" means. So the Skeptic turns to a new page and writes down exactly which three conditions a book has to satisfy (Figure 9):

> If a book of rules is consistent, if its axioms can be recognized by a mechanical method, and if it contains enough arithmetic, then there is a statement about numbers that this book can neither prove nor disprove.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/9.png" alt="Figure 9: Gödel's first theorem, with its three conditions" loading="lazy">
  <figcaption>Figure 9: Gödel's first theorem, with its three conditions</figcaption>
</figure>

This is **Gödel's first incompleteness theorem**, which Kurt Gödel published in 1931. At that time there were no computers as we know them.

Lean is not a book from 1931, says Cleo. It is a modern program, and perhaps the theorem does not apply to it.

The Skeptic asks her three questions. First he asks whether the rules of Lean are consistent, and Cleo says that everybody believes this. Then he asks whether its axioms can be recognized mechanically. Of course, says Cleo, this is what the program was made for. And finally he asks whether it contains the natural numbers, with addition and multiplication. Cleo has to say yes for the third time. So all three conditions are satisfied, says the Skeptic. Then there is a statement of this kind for Lean too, and Lean can neither prove nor disprove it.

Cleo still has some hope, because the computers become faster every year, and AI becomes more intelligent. But the Skeptic says that this does not help. They can find a proof sooner, but only if there is one.

## Are there undecidable questions that matter?

Cleo has to accept the theorem, but she does not think that it is important. The Skeptic has made up $$G$$ for this purpose, she says, and no mathematician has ever wanted to know whether it is true. She dictates a new sentence to him:

> No question that mathematicians really ask is undecidable.

The Skeptic turns back many pages in his notebook, to a question that is older than Gödel's theorem. It is about the sizes of infinite sets, he says. Are there more points on a line than natural numbers?

Ben asks how they can be compared, if both of them are infinite. Ada explains that they are arranged in pairs. There are as many even numbers as natural numbers, for example, because we can put $$0$$ together with $$0$$, $$1$$ with $$2$$, $$2$$ with $$4$$, and so on, and nothing is left over on either side. Georg Cantor discovered that this does not work for the natural numbers and the points on a line. Whatever pairs we make, some points are left over. So there are more points than numbers.

Then the Skeptic asks whether there is a set whose size lies between these two. The **continuum hypothesis** says that there is none. When David Hilbert made a list of the most important open problems in the year 1900, he put this question first. So mathematicians have really asked it, and it is undecidable. It cannot be written in the book of arithmetic, which is only about numbers. But there is another book, the book of sets, which contains the usual axioms about sets, and this book can neither prove the continuum hypothesis nor disprove it.

Cleo does not believe him. How can anybody know this, she asks. There are infinitely many possible proofs, and nobody can look through all of them. Perhaps people have not searched long enough.

The Skeptic answers with an example. He writes a very small book, which has only three axioms:

$$a+b=b+a,\qquad (a+b)+c=a+(b+c),\qquad a+0=a.$$

Then he asks the friends to decide a single statement with this book:

> There is an $$x$$ with $$x+1=0$$.

This is easy, says Ben. There is no natural number that comes before $$0$$. The three axioms hold for the natural numbers, and the statement is false. So the book must disprove it.

But the axioms are not only about the natural numbers, says Cleo, and she points to the clock on the wall. It has the hours from $$0$$ to $$11$$. Five hours after ten o'clock it is three o'clock, so on the clock $$10+5=3$$. All three axioms hold there too. And one hour after eleven it is $$0$$ again, so $$11+1=0$$. The statement is true, and the book must prove it (Figure 10).

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/10.png" alt="Figure 10: Three axioms that hold for the numbers and also for the clock" loading="lazy">
  <figcaption>Figure 10: Three axioms that hold for the numbers and also for the clock</figcaption>
</figure>

Each of you is right about your own example, says the Skeptic, and therefore both of you are wrong about the book. What the book proves is true wherever its axioms hold. If it proved the statement, then the statement would be true for the natural numbers, and Ben has shown that it is false there. If it disproved the statement, then it would be false on the clock, and Cleo has shown that it is true there. So the statement is undecidable in this book, and nobody had to look through all the proofs.

Ada knows the word for this. The natural numbers and the clock are two **models** of the small book, which means that all its axioms hold in them. If a statement is true in one model and false in another, it is undecidable.

The same has been done for the continuum hypothesis, says the Skeptic, although it was far more difficult than looking at a clock. In 1940, Gödel described a model of the axioms about sets in which there is nothing between the two sizes. In 1963, Paul Cohen found a way to make models in which there is something in between (Figure 11). In Lean, the hypothesis is undecidable too.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/11.png" alt="Figure 11: The continuum hypothesis holds in one model and fails in another" loading="lazy">
  <figcaption>Figure 11: The continuum hypothesis holds in one model and fails in another</figcaption>
</figure>

Cleo has to cross out her sentence. But she reminds the Skeptic of the list that she read out at the beginning. The Riemann hypothesis is not undecidable, she says, and neither are the other problems on this list, because Lean has accepted a proof for each of them. The Skeptic agrees. But could you have promised this before the proofs were found, he asks. She could not, and she cannot promise it for the next problem either.

So Cleo takes the notebook, and in her very first claim she crosses out the word "every". Then she says that she can live with a few gaps. What matters is that she can rely on the rest. If a theorem prover has accepted a proof, there is no doubt any more, and this was never possible before. She writes down another claim:

> Whatever a theorem prover has accepted is certain.

## Can the prover check itself?

The Skeptic does not like the word "certain", and he looks for something that could go wrong.

Perhaps the last line of a proof does not say what you think it says, he begins. Then we read it, says Ada, together with the definitions that it uses. This is much less to read than seventeen million lines.

Perhaps there is a mistake in the program, says the Skeptic. Lean was written by people, and people make mistakes. Cleo knows this, because she has built many machines herself. Mistakes have indeed been found in Lean, she says, and they have been corrected. But there are several other programs, written by different people, and the same proof can be given to all of them. For the Riemann hypothesis, they all came to the same result.

But all these programs use the same rules, says the Skeptic. Perhaps the rules lead to a contradiction. Then everything can be proved with them, even that $$0=1$$. Every program would accept such a proof, because no rule has been broken.

The rules were written by experts, says Cleo, and many people have looked at them. The Skeptic shows her a page about Gottlob Frege, who invented the first formal system. Frege was an expert too, and he spent many years on a book about the foundations of arithmetic. In 1902, when the second volume was being printed, he received a letter from Bertrand Russell. Russell had found a contradiction that follows from the axioms.

Then it is not enough to look at the rules, says Cleo. We need a proof that they are consistent, and proofs are what a theorem prover is made for. Lean should prove that its own rules are consistent, and then the matter would be settled once and for all. The other two like this idea. They want to begin with the book of arithmetic again, because it is so much shorter than the rules of Lean, and Cleo dictates the claim:

> The book of arithmetic can prove that it is consistent.

The Skeptic has an old entry about this too. About a hundred years ago, Hilbert wanted to write down all of mathematics as a book of rules, and he wanted a proof that this book never leads to a contradiction. Next to the entry it says that the proof is still owed. And how do you want to write down your statement, he asks. The book of arithmetic talks about numbers, and it has no word for "consistent", or even for "book".

You have shown us yourself how to do this, says Ada. Proofs are numbers. A book is consistent if there is no proof of $$0=1$$ in it, because this line could be proved from a contradiction too. So we write that no number is the number of a proof of $$0=1$$. Inside the book, this is a statement about numbers like all the others. But we are looking at the book from outside, and we know what the numbers stand for, so we can read it as "this book is consistent" (Figure 12).

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/12.png" alt="Figure 12: The same fact, inside the book and outside it" loading="lazy">
  <figcaption>Figure 12: The same fact, inside the book and outside it</figcaption>
</figure>

The Skeptic has to accept this, because it is his own method. Now we only need a proof, says Cleo, and she lets her machine search for it. It goes through one list of lines after another.

While it is running, the Skeptic asks the friends how they know that $$G$$ is true. Ben repeats the argument. If the book is consistent, he says, then $$G$$ has no proof. And $$G$$ says just this, so $$G$$ is true. Then the Skeptic asks them whether the book could follow this argument too.

Ada does not see why not. The argument was only about proofs, she says, and proofs are numbers. "This book is consistent" says that no number is the number of a proof of $$0=1$$. And $$G$$ says that no number is the number of a proof of $$G$$. So for the book, our argument is about the following statement:

> If no number is the number of a proof of $$0=1$$, then no number is the number of a proof of $$G$$.

The Skeptic asks whether the book can prove this statement. Ada says that it can, and she writes down the whole argument in the language of the book, and the Clerk checks it. It is a long list, but there is a reason for every line. So the book has a proof of this statement, and if we read it from outside again, it says:

> If this book is consistent, then $$G$$.

But this is not yet a proof of $$G$$, says Ben. The book has only proved the "if" and the "then" together. It has not proved that it is consistent, and this is what the machine is still looking for.

The Skeptic asks them to suppose that the machine finds it. Then the book has proved two statements. The first one says that if the book is consistent, then $$G$$. The second one says that the book is consistent. Cleo sees that they can use the rule of the Clerk now. They remove the beginning of the first statement, and what is left is $$G$$. So the book would have a proof of $$G$$.

But there is no proof of $$G$$ if the book is consistent, says Ben. We have just said so. And then the friends see what this means for their claim. If the book is consistent, the machine will never find what it is looking for (Figure 13). Cleo switches it off.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/13.png" alt="Figure 13: Why the book cannot prove its own consistency" loading="lazy">
  <figcaption>Figure 13: Why the book cannot prove its own consistency</figcaption>
</figure>

The Skeptic crosses out the claim, and he writes down what he has shown instead:

> If a book satisfies the three conditions of the first theorem, it cannot prove that it is consistent.

This is **Gödel's second incompleteness theorem**, and it applies to Lean as well.

But Cleo does not give up. The book of arithmetic cannot prove this about itself, she says, but perhaps another book can do it. Ada knows a word for a book that talks about another book. It is called a **metatheory**. And in order to rely on the metatheory, says Cleo, we should also ask it to prove that it is consistent itself. She dictates the next claim to the Skeptic:

> If a book proves that it is consistent, and also that the book of arithmetic is consistent, then both of them are consistent.

The Skeptic says that he already has a book of this kind. He puts Ben's book on the table, the one with the axiom $$0=1$$. Everything can be proved in it. So it proves that the book of arithmetic is consistent, and it also proves that it is consistent itself. But it is not consistent. So if a book proves that it is consistent, this does not tell us whether it really is. It is the same with people, says the Skeptic. An honest person says "I always tell the truth", but a liar says this too. If we only hear this sentence, we cannot know which of the two is speaking.

Cleo has to cross out her claim. But now Ben does not understand why the theorem should be important. The book of arithmetic cannot prove that it is consistent, he says, and this looked like bad news. But the Skeptic has just shown that such a proof would be worth nothing, even if we had it. So what have we lost?

Ada says that they have to look at what Hilbert wanted. He did not want a book to prove something about itself. He wanted to have a small and simple book, whose axioms nobody doubts, and this small book should prove that a large one is consistent. Such a proof would really help, because everybody trusts the small book already. So the question is not what a book says about itself, but whether we have a reason to trust it.

This is what we have lost, says the Skeptic, because the theorem shows that Hilbert's plan does not work for the book of arithmetic. Suppose that a small book proves that the book of arithmetic is consistent, and that everything in the small book is also contained in the book of arithmetic. Then we can copy the proof, line by line, into the book of arithmetic. So the book of arithmetic would prove that it is consistent, and you have just seen that it cannot do this. If the whole book is not able to prove it, then a small part of it is not able to do it either.

Cleo asks how mathematicians can know at all that the book of arithmetic is consistent. Ada gives her the usual reason. The axioms are true for the natural numbers, she says, and so everything that follows from them is true for the natural numbers too. But $$0=1$$ is not true for them, and therefore it cannot be proved. The friends find this convincing.

The Skeptic asks in which book this argument is written. It cannot be the book of arithmetic, and Ada has to agree. The argument talks about all the natural numbers together, and about what is true for them, and this requires the axioms about sets. For Lean it is similar, she says. There is a proof that the rules of Lean are consistent if a certain system of axioms about sets is consistent. The Skeptic repeats the word "if". He asks her how she knows that the axioms about sets do not lead to a contradiction.

This time the friends have no answer. They could write a third book, which proves that the second one is consistent, but then the Skeptic would ask the same question about the third one, and this would never come to an end. So at some point they have to trust a book of rules, although they cannot prove that it is consistent without trusting another book. This holds for the rules of Lean too. Cleo looks at her claim that whatever a theorem prover has accepted is certain, and she does not know whether she should cross it out.

## Are the computer proofs worth nothing, then?

Now it is the Skeptic who makes a claim. He points to the list that Cleo read out at the beginning, with the Riemann hypothesis, the *abc* conjecture and the other problems that have been solved with the help of AI. Lean has accepted a proof for each of them. But the Skeptic writes into his notebook:

> No proof that Lean has accepted is certain, and so these proofs are worth nothing.

You have always asked us for proofs, says Cleo, and now you owe us one. She puts the six lines about Euclid's triangle in front of him, and asks him which of these lines is wrong. The Skeptic reads them once more, and he has no objection to any of them. If we accept the axioms, he says, then $$AC$$ and $$BC$$ are equal.

It is the same with the proof of the Riemann hypothesis, says Cleo. Gödel's first theorem says that for some statements there is no such list of lines. It does not damage the proofs that we have.

If we accept the axioms, repeats the Skeptic. But you have no proof that they never lead to a contradiction. If somebody finds one, all your proofs are lost.

They are not lost, says Ada, because we know what people did when such things happened. Euclid had used an axiom without mentioning it, and for a long time hardly anybody noticed this. When it was noticed, nobody gave up the triangle. The axiom was added to the book, and the proof was still correct. In Frege's book, one axiom said too much. It said that there is a set for every property that anybody can think of, and from this Russell obtained his contradiction. Mathematicians replaced it by more careful axioms. After this, they could still prove that $$2+2=4$$, and that there are infinitely many prime numbers. So a contradiction would be bad for the rules, but probably not for the Riemann hypothesis. We would have to check its proof again with better rules.

The Skeptic repeats the word "probably". Cleo replies that mathematicians have worked with the axioms of today for about a hundred years, and no contradiction has turned up. The Skeptic says that this is not a proof. Cleo agrees with him, but she thinks that it is a good reason, and the Skeptic cannot deny this. So he crosses out his claim, and writes a more careful one:

> Every proof depends on rules, and nobody can prove that these rules are consistent without trusting some other rules.

Cleo and Ada have nothing to say against this. But Ben does not want to depend on rules at all. The book of arithmetic cannot prove $$G$$, he says, and yet all of us saw that $$G$$ is true. He takes the pencil and writes his own claim next to the one of the Skeptic:

> People can see that something is true, and they do not need any rules for this.

The Skeptic takes a book from the table, and holds it in such a way that Ben cannot read the cover. For the book of arithmetic he has made the statement $$G$$. Now he makes a statement in the same way for the book in his hand, and he calls it $$H$$:

> $$H$$ has no proof in the book that I am holding.

He asks Ben whether $$H$$ is true. Ben says that it is, because it is the same as with $$G$$. Then the Skeptic opens the book and shows him the axiom $$0=1$$. It is the book that Ben has written himself. In this book every statement has a proof, and so $$H$$ has one too. But $$H$$ says that it has none, so $$H$$ is false (Figure 14).

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/14.png" alt="Figure 14: G is true, but H is false, because Ben's book is not consistent" loading="lazy">
  <figcaption>Figure 14: G is true, but H is false, because Ben's book is not consistent</figcaption>
</figure>

Ben sees that he was too quick. To know that such a statement is true, he has to know that the book is consistent. But for the book of arithmetic I do believe this, he says, and I have good reasons. So you believe exactly what the book cannot prove about itself, says the Skeptic.

But then I still know something that a machine cannot find out, says Ben. I know that $$G$$ is true, and Cleo's machine can search in the book of arithmetic forever, and it will never find a proof of $$G$$.

This is only because nobody has told the machine what you believe, says Cleo. She takes another copy of the book of arithmetic, and writes one more axiom into it, which says that the book of arithmetic is consistent. The machine can already prove that if the book of arithmetic is consistent, then $$G$$. Ada has written down this proof before. With the new axiom, the machine also knows that the book of arithmetic is consistent, and so it obtains $$G$$.

So Ben and the machine are in the same position, says the Skeptic. If they do not assume that the book of arithmetic is consistent, neither of them can know that $$G$$ is true. If they assume it, both of them can. Ben has to cross out his claim. Ada adds that this does not show that people are machines. There may be differences between them, but $$G$$ is not an example of one.

## Closing

Cleo takes the notebook and turns the pages. Hardly any sentence has survived. Most of her own are crossed out, Ben's is crossed out, and the Skeptic has crossed out some of his own too. In her very first claim, the word "every" is missing. The two theorems are still there, and so is the last sentence of the Skeptic. And then there is her claim about theorem provers:

> Whatever a theorem prover has accepted is certain.

You have to cross out this one as well, says the Skeptic, and Cleo does it. But she does not want to leave with a notebook full of crossed-out sentences. She proposes that they write one more sentence together. This time she is careful, and she begins only with what the Clerk can check, and what a theorem prover can check as well:

> A proof shows that a statement follows from the rules of a book.

The Skeptic has nothing to object to this. But it is not everything that we have found out, he says. Somebody could read this sentence, and still hope to find one book that settles all questions. Ben replies that there is no such book, unless it is as useless as the three books that they have written themselves. The Skeptic goes on. Somebody could also hope that a good book proves that it is consistent. Ada says that this is not possible either. Cleo adds both, and in the end it says:

> A proof shows that a statement follows from the rules of a book. If the book is consistent and good enough for mathematics, it does not settle every question, and it cannot prove that it is consistent.

The Skeptic reads it twice, and he agrees. But then he puts a small mark next to the words "if the book is consistent", and writes that a proof is still owed. Cleo says that this mark will probably stay there, and the Skeptic asks her whether she minds this. She does not. For two thousand years, people worked with Euclid's book, although not every axiom was written down in it, she says, and they found out a great deal. The Skeptic asks what they will do if somebody finds a contradiction in the rules of today. Then we will repair the rules, says Cleo, as it was done before. We can live with this.

The Skeptic thinks about it. He can live with it as well, he says, as long as he may keep his notebook.

But we still do not know why the Riemann hypothesis is true, says Ben. Cleo has nothing to say against this. She gives him the shorter one of the two proofs, and he begins to look for a drawing.

The Clerk has closed his books. He asks whether anybody has another proof for him to check. Cleo looks at her list of solved problems. Since they sat down, three new ones have arrived.

## Appendix: how a statement can talk about itself

In the article, the Skeptic claims that there is a statement $$G$$ which says that $$G$$ itself has no proof. This is how it can be constructed.

We begin with texts that have a gap, such as "the number $$\square$$ is even". When we put a number into the gap, we obtain a statement. With $$6$$ we get "the number $$6$$ is even". A text with a gap can also be typed into a computer, so it has a number too. So we can take a text with a gap and put its own number into the gap. Suppose that "the number $$\square$$ is even" has the number $$n$$. Then the result is "the number $$n$$ is even", which is an ordinary statement about the number $$n$$. We call this operation **filling a text with its own number**. It consists only of replacing some signs by others, so it is a calculation, and the book can describe it.

Now consider the following text, which has a gap too:

> If text number $$\square$$ is filled with its own number, the result has no proof.

This text also has a number, which we call $$t$$. We fill the text with its own number, and we call the result $$G$$ (Figure 15):

> If text number $$t$$ is filled with its own number, the result has no proof.

What does $$G$$ talk about? It talks about the statement that we get when text number $$t$$ is filled with its own number. But text number $$t$$ is the text above, and when we filled it with its own number, we got $$G$$. So the statement that $$G$$ talks about is $$G$$ itself, and $$G$$ says that it has no proof.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/15.png" alt="Figure 15: Filling a text with its own number" loading="lazy">
  <figcaption>Figure 15: Filling a text with its own number</figcaption>
</figure>

$$G$$ does not contain its own number. It contains only $$t$$, which was known before $$G$$ was written down, and a description of how $$G$$ is made from it. This answers the objection of Ada.

## Appendix: how a long calculation becomes a statement

The Clerk repeats his steps, and we do not know beforehand how often. We do not know either how long the lines are. How can this be written down with addition and multiplication?

Take a simpler example first. The book has no sign for powers, and we want to say that $$m$$ is a power of $$3$$. We can describe a calculation that begins with $$1$$ and multiplies by $$3$$ again and again. All the intermediate results are written on a sheet: $$1,3,9,27$$, and so on. Then we say the following:

> There is a sheet such that the first number on it is $$1$$, every other number is three times the one before it, and the last number is $$m$$.

The powers of ten, which we need for cutting a line into two parts, can be described in the same way.

The work of the Clerk can be described with a sheet too. It contains all his intermediate results, every one of them follows from the earlier ones by a single step, and at the end it says "accepted". The article on [P versus NP]({% post_url 2026-12-25-p-versus-np %}) uses a sheet of this kind too.

But the book talks only about numbers, so the whole sheet has to become a number, and it must be possible to read the entries again. If we simply wrote them one after another, we would need powers of $$10$$ in order to find an entry, and powers are what we wanted to explain. Gödel found another way, which uses remainders. For every list of numbers, there are two numbers $$c$$ and $$d$$, such that the entries of the list are the remainders when $$c$$ is divided by $$d+1$$, by $$2d+1$$, by $$3d+1$$, and so on.

For example, the list $$1,3,9$$ is contained in the numbers $$c=484$$ and $$d=6$$ (Figure 16). If we divide $$484$$ by $$7$$, by $$13$$ and by $$19$$, the remainders are $$1$$, $$3$$ and $$9$$.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godel/16.png" alt="Figure 16: The numbers 484 and 6 contain the list 1, 3, 9" loading="lazy">
  <figcaption>Figure 16: The numbers 484 and 6 contain the list 1, 3, 9</figcaption>
</figure>

To read an entry, we need only one division with a remainder, and we have seen that this can be expressed with addition and multiplication. So instead of "there is a sheet" we can say "there are two numbers $$c$$ and $$d$$", and the whole calculation has become a statement about numbers. That such numbers exist for every list follows from an old theorem about remainders, which is called the Chinese remainder theorem.

## Notes

- **The proofs of the Riemann hypothesis.** The first proof was released on November 20, 2026 by the mathematician Levent Alpöge, who had developed it together with the AI model Claude. On the next day, the organizations behind Lean and its mathematical library confirmed that the statement and the proof are correct. OpenAI released its papers on arithmetic tensor geometry on December 12. They prove the extended Riemann hypothesis, which contains the ordinary one as a special case.
- **The rules of Lean.** The Clerk's proof about the triangle is simplified. Lean is based on type theory, in which proofs look different, but for Gödel's theorems this does not matter. Type theory is explained in the articles on [this site]({% post_url 2026-12-25-type-theory-1-equality-and-univalence %}). That the rules of Lean are consistent, if certain axioms about sets are consistent, was proved by Mario Carneiro in 2019. These are the usual axioms, together with some stronger ones.
- **Gödel's numbers.** There was no UTF-8 in 1931, so Gödel had to invent his own way of turning lines into numbers. It uses products of prime numbers. Any other way will do, as long as the text can be recovered from the number by a calculation. In UTF-8, many signs need several numbers in a row. The arrow in Figure 4 is stored as $$226$$, $$134$$ and $$146$$. If the line $$A$$ contains an arrow itself, it is put in brackets, so that it is clear where it ends.
- **That $$G$$ cannot be disproved.** In the article, this follows because the book does not prove anything false about numbers, which is more than consistency. In 1936, John Barkley Rosser found a slightly different statement, for which consistency is enough. The theorem in the article is stated in this form.
- **Enough arithmetic.** For the first theorem, a few simple axioms about addition and multiplication are sufficient. The second theorem needs somewhat more, for example proofs by induction. That the arithmetic of addition alone has a complete book was proved by Mojżesz Presburger in 1929.
- **The continuum hypothesis.** The results of Gödel and Cohen assume that the axioms about sets are consistent. Whether the hypothesis is true is a question on which mathematicians do not agree. For $$G$$, everybody knows which numbers are meant, but for sets it is not clear that one of the many models is the right one.
- **Another meaning of "complete".** In 1929, Gödel also proved a **completeness** theorem. It says that a statement can be proved from the axioms if it holds in all of their models. This does not contradict the other theorems. $$G$$ holds for the ordinary numbers, but there are other models of the axioms in which it does not hold.

## References

- Kurt Gödel, *Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I*, 1931
- Ernest Nagel, James R. Newman, *Gödel's Proof*, 1958
- Torkel Franzén, *Gödel's Theorem: An Incomplete Guide to Its Use and Abuse*, 2005
- Mario Carneiro, *The Type Theory of Lean*, 2019
- Lean FRO and Mathlib Initiative, *Lean verification of the Riemann Hypothesis*, 2026
