---
layout: post
title: "Gödel’s Incompleteness Theorems and the Limits of Proof"
subtitle: "If a machine can check every proof, can every question be settled?"
description: "A dialogue that explains Gödel’s two theorems: why rules that a machine can check cannot settle every question about numbers without contradicting themselves, and why they cannot prove that they are free of contradictions."
date: 2026-12-25 14:00:00 -0800
tags: [mathematics]
featured: true
---
Cleo has rented a small shop, and Ada, Ben, the Skeptic and the Clerk have come to see it. There is not much to see yet, only a counter, a computer, a few chairs and a clock on the wall, and so they sit down and talk about the news. In the last weeks, several famous problems of mathematics have been solved with the help of AI. The Riemann hypothesis has even been proved twice, first with a proof of about seventeen million lines, and soon after that with a completely different one, which is much shorter. Nobody has read the seventeen million lines, but a computer program called Lean has checked all of them. Such a program is called a **theorem prover**.

This is why Cleo has rented the shop. One machine finds the proofs, and another machine checks them, and so it is only a question of time until everything has been worked out. All that is missing is an office where people can bring their questions. The sign for the door is ready, and the paint is still wet:

> Every question will be answered.

Ben likes the idea, although he would prefer an office that also explains the answers, because he has tried to read the seventeen million lines and has given up after the first page. The Skeptic asks Cleo for how long she has paid the rent. For one year, says Cleo. The Skeptic thinks that this is a long time. But Ada and Ben have promised to help behind the counter, and the Clerk, who will check the proofs, has already brought his book and his stamps.

<!--more-->

## How does the office work?

It works like any other office, says Cleo. A customer comes in, writes a statement on a form, and hands in the application. The machine looks for a proof, and what it finds goes to the Clerk. He has two stamps. If there is a proof of the statement in front of him, he stamps the application **"proved"**. If there is a proof of the opposite, he stamps it **"disproved"** (Figure 1).

<figure>
  <img src="{{ site.baseurl }}/images/posts/godels-incompleteness-theorems/1.png" alt="Figure 1: The way of an application through the office" loading="lazy">
  <figcaption>Figure 1: The way of an application through the office</figcaption>
</figure>

The Skeptic would like to know how the Clerk can check a proof if nobody understands it. The Clerk shows him his book. It contains **axioms**, which are statements that are accepted without a proof, and rules, which say how a new statement may be obtained from earlier ones. Such a book is called a **formal system**. A **proof** is a list of lines, and every line must be an axiom, or it must follow from earlier lines by one of the rules. For example, if there is a line $$A$$, and another line $$A\to B$$, which means "if $$A$$, then $$B$$", he may write down the line $$B$$. He only has to compare the signs, and he does not need to know what $$A$$ and $$B$$ are about. The Skeptic asks him whether it does not bother him that he does not understand what he is stamping. The Clerk looks at the form, and he answers that there is no line for this.

They want to begin with something small, and so the office will only accept statements about the natural numbers $$0,1,2,3,\ldots$$ and their addition and multiplication. The Clerk has a short book for them, which is called the **book of arithmetic**. Ben fills in the first form as a test. He writes that every even number greater than $$2$$ is the sum of two prime numbers. This is called **Goldbach's conjecture**, and nobody knows whether it is true. Cleo's machine begins to work. If necessary, it goes through all possible lists of lines, first the short ones and then the longer ones, and so it cannot miss a proof.

If there is one, says the Skeptic. There has to be one, answers Cleo. The statement is either true or false, and so the machine must find a proof of the statement or a proof of its opposite. The Skeptic remarks that she has changed the word. The Clerk has no stamp for "true". He asks her whether the Riemann hypothesis was true a year ago, and Cleo says that it was, because the prime numbers have not changed since then. But a year ago it was not proved. So "true" says something about the numbers, and "proved" says something about a list of lines and a book, and these are two different things.

But in a good book they go together, says Cleo. A book in which every statement or its opposite has a proof is called **complete**, and she supposes that the book of arithmetic is complete. The Skeptic asks her whether anybody has checked this. Cleo has rented the shop for a year, and she says that they will see.

## Which stamp does the first application get?

On the next morning, Cleo, Ada, Ben and the Clerk are standing behind the counter when the door opens, and the first customer is the Skeptic. He asks for a form, and he does not have to think for a long time before he fills it in:

> This application will never be stamped "proved".

The Clerk checks whether his name and the date are in the right place, and then he reads the statement. He takes the stamp "proved" and holds it over the paper. If he stamps it, then the statement on the form is false, and the office has proved something that is false. He puts the stamp back. Then he takes the stamp "disproved". This would mean that the opposite has been proved, and the opposite says that the application will be stamped "proved" one day. But he has just seen that this must never happen. So he puts this stamp back too (Figure 2). There is a tray on the counter for applications that have not been decided yet, and the Clerk lays the paper into it.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godels-incompleteness-theorems/2.png" alt="Figure 2: The first application. Both stamps would be wrong" loading="lazy">
  <figcaption>Figure 2: The first application. Both stamps would be wrong</figcaption>
</figure>

The Skeptic says that he is not in a hurry, and he sits down on one of the chairs. Ada has been reading the application over the Clerk's shoulder. If he never stamps it, she says, then what it says is true. Everybody in the shop can see this, and the Clerk is the only one who cannot confirm it. The Clerk replies that he can neither confirm nor deny this.

Cleo looks at the application for a while, and then she gives it back to the Skeptic. The office only accepts statements about numbers, she says, and this one is about a stamp. The Skeptic has to admit that she is right. He asks whether his application would be accepted if it were about numbers. Of course, says Cleo, and she points to the sign on the shop door, which says that every question will be answered.

## Can it be written as a statement about numbers?

In the afternoon he comes back with a very long roll of paper. Before he hands it in, he asks Cleo how a computer stores a text. It is stored as numbers, says Cleo. In the usual way of doing this, which is called **UTF-8**, the digit $$1$$ is stored as $$49$$, for example, and the plus sign as $$43$$. Then we can write these numbers one after another, says the Skeptic, and every statement becomes a single long number (Figure 3). A proof is a list of lines, and so it becomes a number too, and even the seventeen million lines about the Riemann hypothesis are only one number, although it has a great many digits.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godels-incompleteness-theorems/3.png" alt="Figure 3: Every line in the book becomes a number" loading="lazy">
  <figcaption>Figure 3: Every line in the book becomes a number</figcaption>
</figure>

But the Clerk does more than read a text, says Ben, because he checks whether a proof is correct. The Skeptic asks the Clerk to show them once more what he does when he has a line $$A$$ and a line $$A\to B$$. The Clerk looks whether the second line begins with $$A$$ and an arrow. Then he removes this beginning, and what is left is $$B$$. The same can be done with the numbers. If a long number is divided by a suitable power of ten, the remainder is the number of $$B$$, and the other part has to be the number of $$A$$ followed by the number of the arrow (Figure 4). So this step is a calculation, and with the other rules it is similar. Whether a certain list of lines is a proof of a certain statement is only a question about two numbers.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godels-incompleteness-theorems/4.png" alt="Figure 4: A rule of the book, applied to signs and to numbers" loading="lazy">
  <figcaption>Figure 4: A rule of the book, applied to signs and to numbers</figcaption>
</figure>

Ada wants to know whether the book of arithmetic can express this, since it has only addition and multiplication. For a division it is enough, says the Skeptic, because "$$17$$ divided by $$5$$ is $$3$$ with the remainder $$2$$" can be written as $$17=5\times 3+2$$. For powers of ten, and for proofs with any number of lines, an idea by Gödel is needed, which is explained in the appendix. In the end there is a statement about two numbers $$p$$ and $$s$$. It says that $$p$$ is the number of a proof, and that this proof proves the statement with the number $$s$$. If the book says that there is such a number $$p$$, this means that the statement has a proof. And if it says that there is no such number, the statement has no proof (Figure 5).

<figure>
  <img src="{{ site.baseurl }}/images/posts/godels-incompleteness-theorems/5.png" alt="Figure 5: What the Skeptic wants to say, and how the book of arithmetic says it" loading="lazy">
  <figcaption>Figure 5: What the Skeptic wants to say, and how the book of arithmetic says it</figcaption>
</figure>

So this is my new application, says the Skeptic, and he unrolls the paper on the counter. It contains nothing but numbers, addition, multiplication, and words such as "there is" and "for every". For the friends he has written on the back what it means. He calls the statement $$G$$:

> $$G$$ has no proof in the book of arithmetic.

Ada has one objection. If $$G$$ speaks about itself, then its own number must be somewhere on the paper. But the paper was not finished when he wrote the number down, and so he could not know it yet. The Skeptic answers that the number of $$G$$ is not on the paper. There is only a recipe on it, which tells us how to build a certain statement out of a certain text, and it says that the statement which comes out has no proof. He has chosen the text in such a way that $$G$$ itself comes out. In the appendix it is shown how this is done.

The Clerk goes through the whole roll. All the signs are in his book, and the statement is about numbers. He has not noticed that it is about his own work. He puts the date on it, and the application is accepted.

Then he waits for the machine. Cleo still hopes for a proof of $$G$$, because perhaps the office can live with a single wrong stamp. But Ada thinks it through to the end. If there were a proof of $$G$$, then the Clerk could check it. This checking is a calculation, and the book of arithmetic can carry out every calculation of this kind. So the book could also prove that $$G$$ has a proof, and this is the opposite of $$G$$. The Clerk would have to put both stamps on the same application (Figure 6).

<figure>
  <img src="{{ site.baseurl }}/images/posts/godels-incompleteness-theorems/6.png" alt="Figure 6: What would happen if the book could prove G" loading="lazy">
  <figcaption>Figure 6: What would happen if the book could prove G</figcaption>
</figure>

They ask the Clerk whether this has ever happened. It has not, but he knows the rule for it. If a statement and its opposite have both been proved, one may write down any line. Then every application would get both stamps, says Ada, and the office would be useless. A book in which this cannot happen is called **consistent**. So if the book is consistent, there is no proof of $$G$$. This is exactly what $$G$$ says, and so $$G$$ is true. And there should be no proof of the opposite either, because then the book would have proved something false about numbers.

So $$G$$ is true, and it will get neither of the two stamps. Such a statement is called **undecidable** in this book, and the book is not complete. The Clerk lays the paper into the tray.

Ada does not want to accept that everybody in the shop can see why $$G$$ is true, and only the Clerk cannot. So she stays longer in the evening and writes down the whole argument in the language of the book, line by line, and she gives it to him. The Clerk finds a reason for every line, and he puts his stamp on it. But the last line is not $$G$$, and so her paper goes into the drawer, and $$G$$ stays in the tray. The machine runs through the whole night, and when Cleo opens the shop in the morning, it is still running.

## Can the book be repaired?

Cleo is not discouraged. If the book has nothing about $$G$$, then a page is missing, and a missing page can be added. They all know that $$G$$ is true, and so she takes a copy of the book of arithmetic, writes $$G$$ into it as a new axiom, and gives it to the Clerk. Now there is a proof of $$G$$, and it has only one line. The Clerk stamps the application and puts it into the drawer with the finished ones, and the tray is empty.

When the Skeptic comes in, they show him the stamp. He thanks them and asks for a new form. The statement $$G$$ only said that there is no proof in the **old** book, and this is still true. But the office has a new book now. So he hands in a statement $$G_2$$, which says that it has no proof in the new book. If the new book could prove it, it would contradict itself for the same reason as before, and so $$G_2$$ goes into the tray.

On the next day Cleo has added $$G_2$$ to the book, and the Skeptic comes with $$G_3$$ (Figure 7). After a week, the Clerk greets him by name. Cleo does not want to go on like this for a whole year, and so she writes a rule into the book which says that $$G$$, $$G_2$$, $$G_3$$ and so on are all axioms. The Clerk can find out for every line whether it is one of these statements, and so he can work with this book. But this is again a book, and the Skeptic has brought a statement for it.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godels-incompleteness-theorems/7.png" alt="Figure 7: Every new book has a statement of its own that it cannot prove" loading="lazy">
  <figcaption>Figure 7: Every new book has a statement of its own that it cannot prove</figcaption>
</figure>

Then I have found something that no office in the world can prove, the Skeptic says to Cleo. She opens the drawer and lays his applications on the counter. $$G$$ has been stamped, $$G_2$$ has been stamped, and $$G_3$$ has been stamped too. None of your applications has to wait forever, she says. The Skeptic looks at the tray. That is true, but there is always one that is waiting.

His argument does not depend on what the axioms say, Ada explains to the others. It only uses that proofs can be checked with the book, and that the book can speak about this checking. As long as this does not change, he will come back. So Cleo takes the additional pages out of the book again, because they only cost her a new book every day. The Skeptic withdraws his other applications, because they are about books that are not used any more. But without the additional pages there is no proof of $$G$$ either. So the Clerk takes $$G$$ out of the drawer, writes on it that the stamp is not valid any more, and lays it back into the tray.

## Is there an office without a tray?

If it does not help to repair the book, says Cleo, then perhaps they have begun with the wrong one. Nobody has said that an office must use the book of arithmetic. There are many other books of rules, and they only need a single one for which the Skeptic cannot write down such a statement $$G$$. Ada and Ben think that this is worth a try, and they promise to look for one. The Skeptic says that he already knows one.

A few days later there is a second office on the other side of the street, and it belongs to him. On his sign it says that every application is decided while you wait. Ben goes there with Goldbach's conjecture, and he comes back after five minutes with the stamp "proved". Then Cleo goes there with the opposite, which says that Goldbach's conjecture is false, and it is stamped "proved" as well. She asks to see the book, and among the axioms she finds the line $$0=1$$. From this contradiction every statement can be proved. So nothing ever has to wait in this office, says the Skeptic, and he shows her that there is no tray. He has also stamped that $$2+2=5$$. But nobody learns anything from his stamps, and after the first day no customer comes a second time.

Ben has an idea for a better book. The Clerk's book leaves out some of the truths, such as $$G$$, and the Skeptic's book contains too much. So he writes a book in which nothing false is contained and nothing true is missing. It has a single page, and on this page it says: "Every true statement about numbers is an axiom." Cleo gives him the back room of the shop and lends him the Clerk for a day, and the first customer hands in the statement that $$2$$ is the only even prime number. The Clerk asks whether this is an axiom. It is, says Ben, because it is true. The next customer hands in Goldbach's conjecture, that every even number greater than $$2$$ is the sum of two prime numbers. The Clerk asks whether this is an axiom. It is, says Ben, if it is true. The Clerk asks how he can see this in the book, and at noon the office is closed.

Cleo looks at the problem as a programmer. In order to write down $$G$$, the Skeptic had to describe with addition and multiplication how a proof is checked, and she wonders whether he can still do this if one of the two is missing. She has also found a method by which her computer can decide every statement that contains only addition, and so she uses the back room for a branch office where multiplication is not accepted. On the first evening all the applications have been decided, and all the stamps are correct. The Skeptic comes with a copy of his roll of paper, and it is given back to him, because there is a multiplication sign in the third line. He tries for a long time to write it without this sign, but with addition alone he cannot describe how a proof is checked. Cleo has an office without a tray at last. But the other customers want to multiply too. Without multiplication, nobody can even write down what a prime number is, and after a week she closes the branch.

So they have found three books for which no application has to wait, and nobody wants to use any of them. Ada has looked at all three offices, and she notices that each of them has given up something else (Figure 8). The Skeptic's book is not consistent. In Ben's book, nobody can recognize the axioms. And in Cleo's book there is not enough arithmetic. If an office does not want to give up any of these three things, then it needs a tray.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godels-incompleteness-theorems/8.png" alt="Figure 8: Three offices without a tray, and what each of them has given up" loading="lazy">
  <figcaption>Figure 8: Three offices without a tray, and what each of them has given up</figcaption>
</figure>

When she explains this to the Skeptic, he has nothing to add, except that it can be said more precisely (Figure 9):

> If a book of rules is consistent, if its axioms can be recognized by a mechanical method, and if it contains enough arithmetic, then there is a statement about numbers that this book can neither prove nor disprove.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godels-incompleteness-theorems/9.png" alt="Figure 9: Gödel's first theorem, with its three conditions" loading="lazy">
  <figcaption>Figure 9: Gödel's first theorem, with its three conditions</figcaption>
</figure>

This is **Gödel's first incompleteness theorem**, which Kurt Gödel published in 1931, when there were no computers as we know them. Cleo thinks that a book from that time may have been too weak, and that Lean will do better. She has bought a second computer, on which the office uses the rules of Lean, and the proof of the Riemann hypothesis has already got its stamp there. The Skeptic asks her whether the rules of Lean are consistent. Everybody believes this, says Cleo. He asks her whether its axioms can be recognized mechanically. Of course, says Cleo, because this is what the program was made for. And does it know addition and multiplication? Cleo does not answer any more. She puts a second tray next to the second computer.

## Does anybody else hand in such applications?

All the papers in the trays have come from you, Cleo says to the Skeptic. No mathematician has ever asked whether $$G$$ is true. If they simply did not serve him any more, then the sign on the door would be right after all, and every question would be answered.

The Skeptic puts a copy of an application on the counter that is not his own. It comes from Georg Cantor. He had found out that there are more points on a line than natural numbers, although there are infinitely many of both, because whenever we try to put them together in pairs, some points are left over. He asked whether there is a set whose size lies between the two. The **continuum hypothesis** says that there is none, and when David Hilbert made a list of the most important open problems in 1900, he put this question first. It is not about numbers but about sets, and so it was handed in at another office in the same street, which works with a book that contains the usual axioms about sets. This is a large and respected office, but it has a tray too, and the application is lying there, because this book can neither prove it nor disprove it.

Cleo does not believe him, because nobody can have looked through infinitely many lists of lines. This is not necessary, says the Skeptic, and he asks the Clerk for a very small book with only three axioms:

$$a+b=b+a,\qquad (a+b)+c=a+(b+c),\qquad a+0=a.$$

Then he hands in the statement that there is an $$x$$ with $$x+1=0$$. Ben wants to have it stamped "disproved", because the axioms hold for the natural numbers, and no natural number comes before $$0$$. Cleo wants to have it stamped "proved", and she points to the clock on the wall, which has the hours from $$0$$ to $$11$$. Five hours after ten o'clock it is three o'clock, and so on the clock $$10+5=3$$. The three axioms hold there too, and one hour after eleven it is $$0$$ again, and so $$11+1=0$$ (Figure 10).

<figure>
  <img src="{{ site.baseurl }}/images/posts/godels-incompleteness-theorems/10.png" alt="Figure 10: Three axioms that hold for the numbers and also for the clock" loading="lazy">
  <figcaption>Figure 10: Three axioms that hold for the numbers and also for the clock</figcaption>
</figure>

The Clerk does not take any of the stamps. What his book proves must be true wherever its axioms hold. If he stamped it "proved", it would be wrong for Ben's numbers, and if he stamped it "disproved", it would be wrong for Cleo's clock. So the paper goes into the tray, and nobody had to look through a single list. The numbers and the clock are called **models** of this small book, says Ada. For the axioms about sets, it was much more difficult to find two such models. In 1940, Gödel described one in which there is nothing between the two sizes, and in 1963, Paul Cohen found others in which there is something in between.

Cleo takes down the sign that has been hanging on the shop door since the first day, and she reads it once more: "Every question will be answered." The Riemann hypothesis has been proved, and so have the other problems from the news. But before a proof was found, nobody could have promised this, and she cannot promise it for the next problem either. She paints over the last word, and now it says that every question will be **accepted**.

## Can the office give itself a certificate?

Then there is a letter from the city, and the Clerk reads it out. After some complaints about an office on the other side of the street, every office with a stamp has to show a certificate. It must say that the office will never put both stamps on the same application. The certificate has to carry a stamp, but the letter does not say from which office it must come.

We are an office, says Cleo, and we have a stamp. The book of arithmetic does not contain the word "consistent", but the Skeptic has shown them himself how to deal with this. If the book were not consistent, one could prove any line with it, and so one could prove $$0=1$$ too. So they write on the form that no number is the number of a proof of $$0=1$$. This is a statement about numbers, and the Clerk accepts it. Cleo's machine begins to look for a proof.

In the meantime the Clerk puts his papers in order, as he does before every inspection. In the drawer he finds the paper that Ada wrote on the evening of the second day, in which she wanted to explain to him why $$G$$ is true. Her argument began with the assumption that the book is consistent, and so the last line does not say $$G$$. It says:

> If this book is consistent, then $$G$$.

The Clerk lays the paper next to the new application, and he looks from one to the other. This is the rule that he uses most often. On one paper there is a line $$A\to B$$, and on the other paper there is $$A$$. If he stamps the certificate, he may remove the beginning, and what is left is $$G$$ (Figure 11). Then he would have a proof of $$G$$, and he would have to stamp the application that is still lying in the tray. But if the book is consistent, there is no proof of $$G$$.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godels-incompleteness-theorems/11.png" alt="Figure 11: If the office gave itself the certificate, it would also have to stamp G" loading="lazy">
  <figcaption>Figure 11: If the office gave itself the certificate, it would also have to stamp G</figcaption>
</figure>

He takes the application for the certificate and puts it into the tray, on top of $$G$$. Cleo asks him whether he does not trust his own book. The Clerk answers that this is a question for another office.

On the other side of the street, the certificate is already hanging in the window. The Skeptic has stamped it himself, and it did not take him five minutes, because his book proves everything. So the letter from the city has a strange result, says Ada. The office that can certify itself is the one that nobody should trust, and a reliable office cannot do it. She writes down what they have found:

> If a book satisfies the three conditions of the first theorem, it cannot prove that it is consistent.

This is **Gödel's second incompleteness theorem**, and it holds for Lean as well.

But the city still wants to see a certificate. So Ada takes a copy of the application to the office for sets, which has a larger book. There it is stamped on the same day, and she brings the certificate back. The Skeptic has come over from his side of the street, and he asks her who has given a certificate to the office for sets.

## Are the stamps worth nothing, then?

Nobody has an answer, and so the Skeptic gives them some advice. A reliable office cannot show that its own book is in order, and if it asks a larger office, then that one has the same problem. So you should close, he says, and you can send the Riemann hypothesis back, because the stamp on it is not worth more than mine.

Cleo takes a stamped application out of the drawer, with the list of lines that belongs to it. She asks him which line is wrong. The Skeptic goes through the list, and he does not find any. If we accept the axioms, he says, then it is correct. This is all that the stamp says, answers Cleo. Gödel's theorem says that some applications have to stay in the tray. It does not say anything against those that have been stamped.

But if somebody finds a contradiction in your book, says the Skeptic, you will have to throw everything away. Ada does not think so, because this has happened before. Gottlob Frege had worked for many years on a book of this kind, and in 1902, when the second volume was being printed, he received a letter from Bertrand Russell, who had found a contradiction in the axioms. One of them said too much. It said that there is a set for every property that anybody can think of. It was replaced by more careful axioms, and after that mathematicians could still prove that there are infinitely many prime numbers. So they would have to check the Riemann hypothesis again with a better book, but it would probably get its stamp back. The Skeptic writes down the word "probably". Cleo says that people have worked with the axioms of today for about a hundred years, and nobody has found a contradiction. This is not a proof, says the Skeptic. No, says Cleo, but it is a good reason.

## Closing

The city is satisfied with the certificate from the office for sets, because there is a stamp on it. The Skeptic has closed his own office. Every question was answered there, he says, but nobody came to ask one. In the shop, the application with the Riemann hypothesis hangs on the wall, with its stamp. Ben has taken the shorter of the two proofs home with him, because he still wants to know why the hypothesis is true, and he has begun to look for a drawing.

It is evening, and Cleo has turned off the light in the window. The machine is still working on the first form that Ben filled in, with Goldbach's conjecture, and nobody can say whether it will ever find anything. The Clerk has cleaned his stamps, and he puts the papers in the tray in order. $$G$$ is lying at the bottom, with the date of the second day on it.

The Skeptic is the last customer. He asks the Clerk whether his application is ever going to be stamped. The Clerk looks at the paper, and then at his book. He is sorry, he says, but this is something that he cannot tell him.

## Appendix: how a statement can talk about itself

In the article, the Skeptic claims that there is a statement $$G$$ which says that $$G$$ itself has no proof. This is how it can be constructed.

We begin with texts that have a gap, such as "the number $$\square$$ is even". When we put a number into the gap, we obtain a statement. With $$6$$ we get "the number $$6$$ is even". A text with a gap can also be typed into a computer, so it has a number too. So we can take a text with a gap and put its own number into the gap. Suppose that "the number $$\square$$ is even" has the number $$n$$. Then the result is "the number $$n$$ is even", which is an ordinary statement about the number $$n$$. We call this operation **filling a text with its own number**. It consists only of replacing some signs by others, so it is a calculation, and the book can describe it.

Now consider the following text, which has a gap too:

> If text number $$\square$$ is filled with its own number, the result has no proof.

This text also has a number, which we call $$t$$. We fill the text with its own number, and we call the result $$G$$ (Figure 12):

> If text number $$t$$ is filled with its own number, the result has no proof.

What does $$G$$ talk about? It talks about the statement that we get when text number $$t$$ is filled with its own number. But text number $$t$$ is the text above, and when we filled it with its own number, we got $$G$$. So the statement that $$G$$ talks about is $$G$$ itself, and $$G$$ says that it has no proof.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godels-incompleteness-theorems/12.png" alt="Figure 12: Filling a text with its own number" loading="lazy">
  <figcaption>Figure 12: Filling a text with its own number</figcaption>
</figure>

$$G$$ does not contain its own number. It contains only $$t$$, which was known before $$G$$ was written down, and a description of how $$G$$ is made from it. This answers Ada's objection.

## Appendix: how a long calculation becomes a statement

The Clerk repeats his steps, and we do not know beforehand how often. We do not know either how long the lines are. How can this be written down with addition and multiplication?

Take a simpler example first. The book has no sign for powers, and we want to say that $$m$$ is a power of $$3$$. We can describe a calculation that begins with $$1$$ and multiplies by $$3$$ again and again. All the intermediate results are written on a sheet: $$1,3,9,27$$, and so on. Then we say the following:

> There is a sheet such that the first number on it is $$1$$, every other number is three times the one before it, and the last number is $$m$$.

The powers of ten, which we need for cutting a line into two parts, can be described in the same way.

The work of the Clerk can be described with a sheet too. It contains all his intermediate results, every one of them follows from the earlier ones by a single step, and at the end it says "accepted". The article on [P versus NP]({% post_url 2026-12-25-p-versus-np %}) uses a sheet of this kind too.

But the book talks only about numbers, so the whole sheet has to become a number, and it must be possible to read the entries again. If we simply wrote them one after another, we would need powers of $$10$$ in order to find an entry, and powers are what we wanted to explain. Gödel found another way, which uses remainders. For every list of numbers, there are two numbers $$c$$ and $$d$$, such that the entries of the list are the remainders when $$c$$ is divided by $$d+1$$, by $$2d+1$$, by $$3d+1$$, and so on.

For example, the list $$1,3,9$$ is contained in the numbers $$c=484$$ and $$d=6$$ (Figure 13). If we divide $$484$$ by $$7$$, by $$13$$ and by $$19$$, the remainders are $$1$$, $$3$$ and $$9$$.

<figure>
  <img src="{{ site.baseurl }}/images/posts/godels-incompleteness-theorems/13.png" alt="Figure 13: The numbers 484 and 6 contain the list 1, 3, 9" loading="lazy">
  <figcaption>Figure 13: The numbers 484 and 6 contain the list 1, 3, 9</figcaption>
</figure>

To read an entry, we need only one division with a remainder, and we have seen that this can be expressed with addition and multiplication. So instead of "there is a sheet" we can say "there are two numbers $$c$$ and $$d$$", and the whole calculation has become a statement about numbers. That such numbers exist for every list follows from an old theorem about remainders, which is called the Chinese remainder theorem.

## Notes

- **The proofs of the Riemann hypothesis.** The first proof was released on November 20, 2026 by the mathematician Levent Alpöge, who had developed it together with the AI model Claude. On the next day, the organizations behind Lean and its mathematical library confirmed that the statement and the proof are correct. OpenAI released its papers on arithmetic tensor geometry on December 12. They prove the extended Riemann hypothesis, which contains the ordinary one as a special case.
- **The first application.** The idea of the application that cannot be stamped comes from puzzles by the logician Raymond Smullyan. In one of them, a visitor comes to an island where some people always tell the truth and the others never do. One of the inhabitants claims that the visitor will never believe that this inhabitant is one of those who tell the truth.
- **Gödel's numbers.** There was no UTF-8 in 1931, so Gödel had to invent his own way of turning lines into numbers. It uses products of prime numbers. Any other way will do, as long as the text can be recovered from the number by a calculation. In the figures, each of the numbers is written with three digits, for example $$049$$, so that it is clear where the next one begins. In UTF-8, many signs need several numbers in a row. The arrow in Figure 4 is stored as $$226$$, $$134$$ and $$146$$. If the line $$A$$ contains an arrow itself, it is put in brackets, so that it is clear where it ends.
- **That $$G$$ cannot be disproved.** In the article, we suppose for this that the book does not prove anything false about numbers, which is more than consistency. In 1936, John Barkley Rosser found a slightly different statement, for which consistency is enough. The theorem in the article is stated in this form.
- **Enough arithmetic.** For the first theorem, a few simple axioms about addition and multiplication are sufficient. The second theorem needs somewhat more, for example proofs by induction. That the arithmetic of addition alone has a complete book was proved by Mojżesz Presburger in 1929.
- **The rules of Lean.** The Clerk's book is simplified. Lean is based on type theory, in which proofs look different, but for Gödel's theorems this does not matter. Type theory is explained in the articles on [this site]({% post_url 2026-12-25-type-theory-1-equality-and-univalence %}). That the rules of Lean are consistent, if certain axioms about sets are consistent, was proved by Mario Carneiro in 2019. These are the usual axioms, together with some stronger ones.
- **The continuum hypothesis.** The results of Gödel and Cohen assume that the axioms about sets are consistent. Whether the hypothesis is true is a question on which mathematicians do not agree. For $$G$$, everybody knows which numbers are meant, but for sets it is not clear that one of the many models is the right one.
- **Another meaning of "complete".** In 1929, Gödel also proved a **completeness** theorem. It says that a statement can be proved from the axioms if it holds in all of their models. This does not contradict the other theorems. $$G$$ holds for the ordinary numbers, but there are other models of the axioms in which it does not hold.
- **Hilbert's hope.** David Hilbert wanted to show with very simple rules, which everybody trusts, that the large books of mathematics are consistent. If the simple rules are a part of the book of arithmetic, the second theorem excludes this, because what the whole book cannot prove, a part of it cannot prove either. The usual axioms about sets can prove that arithmetic is consistent, but they are stronger and not simpler.
- **People and machines.** Some people have concluded from the first theorem that a person can see truths which no machine can prove. But we only know that $$G$$ is true if we believe that the book is consistent. If this belief is added to the book as an axiom, a machine can prove $$G$$ too.

## References

- Kurt Gödel, *Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I*, 1931
- Ernest Nagel, James R. Newman, *Gödel's Proof*, 1958
- Raymond Smullyan, *Forever Undecided: A Puzzle Guide to Gödel*, 1987
- Torkel Franzén, *Gödel's Theorem: An Incomplete Guide to Its Use and Abuse*, 2005
- Mario Carneiro, *The Type Theory of Lean*, 2019
- Lean FRO and Mathlib Initiative, *Lean verification of the Riemann Hypothesis*, 2026
