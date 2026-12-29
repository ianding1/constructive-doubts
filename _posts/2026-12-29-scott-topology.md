---
layout: post
title: "Scott Topology and the Meaning of Programs"
subtitle: "How do you write down what a program does?"
description: "A dialogue that explains the Scott topology through what can be observed about a program, and shows how programs that receive themselves can still be understood as functions."
date: 2026-12-29 09:00:00 -0800
tags: [mathematics]
featured: true
---
Ada, Ben and the Skeptic have come to Cleo's office to pick her up for dinner, but she does not want to leave yet. She wants to know what programs do if they receive themselves, and so she has written a program that is called the **mirror**. It receives another program and starts it with this same program as its input. Whatever comes out is the result of the mirror too. The mirror is a program as well, and so she has tried this morning what happens if the mirror receives itself. Since then she has been waiting. Perhaps it will never stop, she says, but perhaps it will stop in the next minute. Before she goes, she has to switch off the computer, and then she would have waited the whole day for nothing.

The Clerk is waiting too. He keeps a **register** of all the programs in the company, with one file for each of them. A file says what the program does with every input, but not how the program is written. The file of the mirror is lying in front of him, and one row in it is still blank. It is the row that says what the mirror does if it receives itself.

Ben does not think that anybody has to wait for this. A program is only a function, he says, which receives an input and gives back an output. If they understand which functions these programs are, they can complete the file by thinking about it, and then they can go to dinner.

The Skeptic does not believe that such a file can be completed at all. The mirror can receive every program, and so there must be a row in its file for every program in the register, even for the mirror itself. He calls the collection of all the files $$D$$, and to keep things simple, he only considers programs that receive a program and give back a program. Then every file in $$D$$ describes a function from $$D$$ to $$D$$, because it says which file the result has if the file of the input is known. And if a program is only a function, every function from $$D$$ to $$D$$ needs a file. So $$D$$ would have to be the same as the collection of its own functions, and he writes this on a sheet of paper:

$$D \;=\; (D\to D)$$

But there are always more functions than files. If there are only two files $$a$$ and $$b$$, a function can give back $$a$$ or $$b$$ for each of them, and this makes four functions for two files (Figure 1). Georg Cantor proved that it is always like this, even if there are infinitely many files. So there is no such $$D$$.

<figure>
  <img src="{{ site.baseurl }}/images/posts/scott/1.png" alt="Figure 1: Two files, but four functions" loading="lazy">
  <figcaption>Figure 1: Two files, but four functions</figcaption>
</figure>

Ben knows this theorem, and there is no mistake in it. Still, Cleo gave the mirror to itself this morning, and no theorem stopped her. So perhaps there is such a $$D$$ after all, and the three of them decide to build it. The Skeptic does not believe that they can do this. He can already see the difficulties that are waiting for them, but he stays, because he wants to see how far they will get.

<!--more-->

## What does a blank row mean?

The Skeptic picks another file out of the register, which looks much simpler. It belongs to a program that was found on an old computer in the cellar, and this program receives a number and gives back a number. So its file is a simple list, with one row for every input, and in each row there is room for the result. For the number $$3$$ the result was $$6$$, and the Clerk has written this down. For the number $$5$$ the program has been running since yesterday on a second screen. Cleo is sure that it hangs, but the row for $$5$$ is blank (Figure 2). The Clerk only writes down what has been seen, and nobody has seen that there is no result for $$5$$. There just has not been one so far. If it comes, he will fill in the row, and he writes in ink, so that nothing is ever crossed out.

<figure>
  <img src="{{ site.baseurl }}/images/posts/scott/2.png" alt="Figure 2: Two rows in the file of the program from the cellar" loading="lazy">
  <figcaption>Figure 2: Two rows in the file of the program from the cellar</figcaption>
</figure>

The Skeptic asks how they are going to build anything out of files like this one. A blank row can mean that there is no result, or that the result has not come yet, and nobody can tell which. So they will never know for sure what a program does.

Cleo does not mind this, because a file can only say what is known about the program so far. The results that are written in it are certain, and the blank rows may still be filled in later. She calls everything that can be known after a finite time an **observation**. "For $$3$$, the result is $$6$$" is an observation. "For $$5$$, there is no result" is not, because a blank row does not say so, no matter how long she waits.

While she is still speaking, a number appears on the second screen. The result for $$5$$ is $$120$$, and the Clerk fills in the row.

Ben draws some files (Figure 3). At the bottom is the file in which all the rows are blank. Above it are the files with one result, then come the files with two results, and so on. If the Clerk can turn a file $$A$$ into a file $$B$$ just by filling in blank rows, Ben says that $$B$$ is **above** $$A$$, and that $$A$$ is **below** $$B$$. At the top, he puts the complete files, in which there is nothing left to fill in, although nobody will ever have one of them on the table.

<figure>
  <img src="{{ site.baseurl }}/images/posts/scott/3.png" alt="Figure 3: Files that are more and more complete. The green ones belong to the observation &quot;for 3, the result is 6&quot;" loading="lazy">
  <figcaption>Figure 3: Files that are more and more complete. The green ones belong to the observation &quot;for 3, the result is 6&quot;</figcaption>
</figure>

The same observation can be made with many files, and so Ben draws it as a set. If a file belongs to this set, every file above it belongs to it too, because it has all the results of the first one, and so the same observation can be made with it. He also notices that nobody has to read a whole file in order to know that it belongs to the set. Here, the row for $$3$$ is enough, and other observations may need more rows of the list, but never infinitely many, because an observation only takes a finite time.

Ada wants to know what happens if observations are combined with "or" and with "and". Ben has seen the answers before, but with points in a plane. There, an **open set** is a set like the inside of a circle, without the points on the circle itself. He writes down what happens to open sets, Ada writes down next to it what happens to observations, and the two columns agree (Figure 4).

<figure>
  <img src="{{ site.baseurl }}/images/posts/scott/4.png" alt="Figure 4: Files behave like points, and observations behave like open sets" loading="lazy">
  <figcaption>Figure 4: Files behave like points, and observations behave like open sets</figcaption>
</figure>

Only the last comparison looks strange at first. "There is a result for every number" combines infinitely many observations with "and". There are files that have a result for every number, but finitely many of their rows are never enough to know this, because there may be no result in the next row. So this is not an observation. In the plane, infinitely many circles around the same point can become smaller and smaller, until they only have this one point in common, and a single point is not an open set.

In mathematics, sets that can be combined like this are called a **topology**. So the observations form a topology, although there is no plane here, and there are no distances. From now on, Ben calls a set of files open if it has the two properties that he has found in his drawing.

## Are there not too many functions?

The Skeptic reminds them of Cantor. There are still more functions than files, and so far they have not got rid of a single one. Cantor's proof even shows them a function for which there can be no file. If $$x$$ is any program, he writes $$x\,x$$ for what comes out when $$x$$ receives itself. This is what the mirror gives back if it receives $$x$$, and the Skeptic only has to change the mirror a little. He takes two different results $$a$$ and $$b$$, and he defines

$$d\,x \;=\; \text{if } x\,x \text{ is } a \text{ then } b \text{ else } a$$

So $$d\,x$$ is always different from $$x\,x$$. But if $$d$$ receives itself, then $$d\,d$$ would have to be different from $$d\,d$$. This is impossible, and so $$d$$ cannot be one of the programs in the register.

Ben asks whether anybody can write a program that does what $$d$$ does. The Skeptic has only written down a function, and perhaps there are functions for which nobody can write a program. The register only needs files for programs that can be written.

Cleo thinks about what such a program could find out about its input. It can only start the input and wait for what happens, and so whoever observes something about the output has also observed something about the input. If the mirror stops, for example, this shows that its input stops when it receives itself. Ben can say this with open sets as well: if a set of outputs is open, the inputs that lead to it form an open set too. In topology, a function with this property is called **continuous**.

In order to see whether $$d$$ is continuous, he draws its inputs on the left and its outputs on the right (Figure 5). On the right, "the result is $$a$$" is an open set. On the left, the blank file leads to $$a$$, because if nothing is known about $$x$$, there is no result for $$x\,x$$. But above the blank file, there are files for which $$x\,x$$ is $$a$$, and they lead to $$b$$. So the inputs that lead to $$a$$ do not form an open set, and $$d$$ is not continuous.

<figure>
  <img src="{{ site.baseurl }}/images/posts/scott/5.png" alt="Figure 5: The outputs on the right form an open set, but the inputs that lead to them do not" loading="lazy">
  <figcaption>Figure 5: The outputs on the right form an open set, but the inputs that lead to them do not</figcaption>
</figure>

Ben says that this can also be understood without the drawing. The more they observe about an input, the more they know about the output, but a new observation must never contradict an old one. With $$d\,d$$, this goes wrong. At the beginning, nothing is known about $$d\,d$$. So it is not $$a$$, and by the definition, the result of $$d\,d$$ is $$a$$. But now they know that $$d\,d$$ is $$a$$, and by the same definition, the result is $$b$$. This contradicts what they have observed before, and so nobody can write a program that does this.

The Skeptic objects that his definition looks exactly like a program. Cleo agrees that she could type it into her computer as it stands, but the program would not do what the definition says. Before it can decide whether $$x\,x$$ is $$a$$, it has to wait for the result of $$x\,x$$, and as long as there is no result, nothing comes out of the program either. So if nothing is known about $$x$$, it does not give back $$a$$, but nothing at all. And if this program receives itself, it has to wait for its own result, and it runs forever. It is a real program, and its function is continuous, but it is not the function that the Skeptic has written down.

So the register does not need a file for $$d$$. They keep the equation $$D=(D\to D)$$, but from now on the arrow only stands for the continuous functions. Cantor's theorem does not forbid this equation any more, but the Skeptic points out that it does not say that there is such a $$D$$ either.

## Where can they begin?

The mirror is a real program, and so its function must be continuous. The Skeptic wants to know what the file of this function looks like. It needs a row for every program in the register, and in each row there has to be the file of the result. But the files of the other programs need a row for the mirror as well. So nobody can begin with any of them before all the others are finished.

Cleo answers that they do not have to write the whole file at once. When they were looking at $$d$$, they began with an input about which nothing was known, and then they asked what happens if they know a little more. She wants to do the same with the mirror. In every round, they ask it a few simple questions, and after each round they know more about it than before. The file of a program that receives numbers was a simple list, but if a program receives programs, each round gets a **page** of its own, and the file is the series of all these pages. To keep things simple, Cleo only asks whether something stops, and not what else comes out.

In the first round, she only asks what the program does if nothing at all is known about its input. The mirror has to start its input, and if nothing is known about this program, nothing comes out. So the Clerk leaves **page 0** of the file blank. A program that does not need its input can stop without it, and then this page says "stops". There are no other possibilities. The two pages are called $$\textsf{\textbf{blank}}_0$$ and $$\textsf{\textbf{stops}}_0$$, where the small number is the number of the page, and the collection of these two is called $$D_0$$.

Ben notices that there is a topology here as well, although there are only two points. Because a blank page can still be filled in, $$\textsf{stops}_0$$ is above $$\textsf{blank}_0$$. "The program stops" is an observation, and so the set that contains only $$\textsf{stops}_0$$ is open. The set that contains only $$\textsf{blank}_0$$ is not open, because nobody can observe that a program does not stop.

In the second round, Cleo asks what the program does if its input has not stopped so far, and what it does if its input stops. In the first case, nothing has come out yet, and so nothing comes out of the mirror either. In the second case, the input stops no matter what it receives, and so it also stops if it receives itself, and the mirror stops too. On **page 1**, the Clerk writes $$\textsf{blank}_0$$ in the row for $$\textsf{blank}_0$$, and $$\textsf{stops}_0$$ in the row for $$\textsf{stops}_0$$.

In the third round, Cleo wants to ask what the mirror does if its input is a program that does not stop if its own input has not stopped so far, and that stops if its own input stops. The Clerk asks her to repeat the question, and she gets lost in the middle of it.

Ada suggests that they give a name to every possible page 1 too, so that they only have to say the name. In each of the two rows, there can be $$\textsf{blank}_0$$ or $$\textsf{stops}_0$$, and this makes four ways to fill in the page (Figure 6). If both rows say $$\textsf{blank}_0$$, the page is called $$\textsf{\textbf{blank}}_1$$, and if both rows say $$\textsf{stops}_0$$, it is called $$\textsf{\textbf{stops}}_1$$. The page of the mirror is called $$\textsf{\textbf{waits}}_1$$, because a program with this page waits until its input has stopped. The fourth way does not need a name. It says $$\textsf{stops}_0$$ for $$\textsf{blank}_0$$, and $$\textsf{blank}_0$$ for $$\textsf{stops}_0$$. Ben sees that it has the same problem as $$d$$. The set that contains only $$\textsf{stops}_0$$ is open, but the input that leads to it is $$\textsf{blank}_0$$, and the set that contains only $$\textsf{blank}_0$$ is not open. So this function is not continuous, and nobody can write a program for it. The other three functions are continuous.

<figure>
  <img src="{{ site.baseurl }}/images/posts/scott/6.png" alt="Figure 6: There are two ways to fill in page 0, and three ways to fill in page 1. The fourth way is not a continuous function" loading="lazy">
  <figcaption>Figure 6: There are two ways to fill in page 0, and three ways to fill in page 1. The fourth way is not a continuous function</figcaption>
</figure>

The collection of the three pages is called $$D_1$$, and it contains all the continuous functions from $$D_0$$ to $$D_0$$. These pages can be put in order as well. At the bottom is $$\textsf{blank}_1$$. If the Clerk writes $$\textsf{stops}_0$$ into the row for $$\textsf{stops}_0$$, he gets $$\textsf{waits}_1$$, and if he writes it into the other row too, he gets $$\textsf{stops}_1$$. So there are open sets in $$D_1$$ too (Figure 7), and they can ask again which functions from $$D_1$$ to $$D_1$$ are continuous.

<figure>
  <img src="{{ site.baseurl }}/images/posts/scott/7.png" alt="Figure 7: The pages 0 and the pages 1, from the bottom to the top. The green sets are open" loading="lazy">
  <figcaption>Figure 7: The pages 0 and the pages 1, from the bottom to the top. The green sets are open</figcaption>
</figure>

Now Cleo can ask her long question in a few words. She wants to know what the mirror does with $$\textsf{waits}_1$$. The mirror receives a program with this page and starts this program with itself as the input. The program only stops after its input has stopped, but its input is the same program again, and it has not stopped. So nothing comes out, and the result is $$\textsf{blank}_1$$. There are only two other questions in this round. For $$\textsf{blank}_1$$ nothing comes out either, and for $$\textsf{stops}_1$$ the mirror stops too, and the result is $$\textsf{stops}_1$$. The Clerk writes the three answers on **page 2** (Figure 8).

<figure>
  <img src="{{ site.baseurl }}/images/posts/scott/8.png" alt="Figure 8: The first pages of the file of the mirror. It is always the same program, but there are more questions on every page" loading="lazy">
  <figcaption>Figure 8: The first pages of the file of the mirror. It is always the same program, but there are more questions on every page</figcaption>
</figure>

The Skeptic does not like these names. On page 0 the mirror is called $$\textsf{blank}_0$$, and on page 1 it is called $$\textsf{waits}_1$$, and he would like to know which of the two it is. For Cleo, it is the same program on both pages, and she has only asked it more questions on the second one. The name $$\textsf{blank}_0$$ only says that they did not know more about the program after the first round.

Cleo says that they can go on like this. In every round, they ask what the program does if it receives an input with one of the possible pages from the round before. All the possible pages 2 form the collection $$D_2$$, and they are the continuous functions from $$D_1$$ to $$D_1$$. All the possible pages 3 form the collection $$D_3$$, and so on. So no page has to wait until another file is finished, because it only needs the possible pages from the round before.

## Can a file be looked up in itself?

The Skeptic has been waiting for this, because now his equation is in trouble again. There are $$2$$ possible pages in $$D_0$$, then $$3$$ in $$D_1$$, and $$10$$ in $$D_2$$, and Cleo's computer finds $$120\,549$$ in $$D_3$$. Every collection contains the functions of the one before, and it is always larger. So none of them is the same as its own functions. And no page has a row for a whole file. It only has rows for the pages with the number before it, and so there is never a row for the page itself. The row that has been blank since this morning is still blank.

Ben answers that the elements of $$D$$ are not single pages, but whole files. A file is the series of all its pages, one from $$D_0$$, one from $$D_1$$, one from $$D_2$$, and so on, without a last one. The collection of all these files is $$D$$. One file is above another if each of its pages is above the page with the same number, and so there are open sets in $$D$$ as well.

The pages of a file have to fit together, and Ben shows this with page 2 of the mirror. It speaks about programs of which page 1 is known, but if page 1 of a program is known, its page 0 is known as well. For $$\textsf{blank}_1$$ it is $$\textsf{blank}_0$$, and for $$\textsf{stops}_1$$ it is $$\textsf{stops}_0$$. So he covers the row for $$\textsf{waits}_1$$ with his hand, and in the other two rows he goes back from page 1 to page 0. Then $$\textsf{blank}_0$$ leads to $$\textsf{blank}_0$$, and $$\textsf{stops}_0$$ leads to $$\textsf{stops}_0$$, and this is what page 1 of the mirror says (Figure 9). In this way, every page repeats what is on the page before and adds something new to it.

<figure>
  <img src="{{ site.baseurl }}/images/posts/scott/9.png" alt="Figure 9: Page 2 of the mirror contains page 1, and only the row for waits₁ is new" loading="lazy">
  <figcaption>Figure 9: Page 2 of the mirror contains page 1, and only the row for \(\textsf{waits}_1\) is new</figcaption>
</figure>

Meanwhile, Ada has put two files next to each other, page by page. She wants to find out what comes out if the first program receives the second one, but without starting the programs, only with the files. Page 1 of the first file has no row for page 1 of the second one. But it has a row for every page 0, and so the two files are just in the wrong position. She moves the second file down by one page (Figure 10). Now page 0 of the second file lies next to page 1 of the first one. She looks it up there, and in its row she finds what these two pages say about the result. Then she looks up page 1 in page 2, which may say something more about the result, and so on. There is always a page that fits, because there is no last page. So she can look up the whole second file in the first one, and everything that she finds together is the file of the result.

<figure>
  <img src="{{ site.baseurl }}/images/posts/scott/10.png" alt="Figure 10: One file is looked up in another. Each page has a row for the page of the other file that comes one number earlier" loading="lazy">
  <figcaption>Figure 10: One file is looked up in another. Each page has a row for the page of the other file that comes one number earlier</figcaption>
</figure>

This also works if the second file is a copy of the first one. So a file can be looked up in itself, although none of its pages can.

So every file in $$D$$ describes a function from $$D$$ to $$D$$, and this function is continuous. The other direction is still missing, because every continuous function has to have a file too. Cleo would write this file page by page. Page 1 says what the function does if only page 0 of the input is known, page 2 says what it does if page 1 of the input is known, and so on.

The Skeptic objects that two different functions could have the same file. He writes down a function that says "stops" for only one program, the one that gives back its input unchanged, and that is blank for all the others. But no page is enough to recognize this program, because there are always other programs with the same page. So the Clerk would have to leave every page of this function blank, and its file would look like the file of a function that never stops.

Cleo answers that nobody can write a program for this function, and for the same reason. If it stopped, they would have observed that its input gives back everything unchanged, and nobody can know this after a finite time. So the function is not continuous. If a function is continuous, it only needs finitely many rows in the file of the input for everything that it says, and there is always a page that has all of them. So everything that it does is written on one of its pages, and two different functions cannot have the same file.

The Skeptic also objects that Cleo's file begins with page 1, while every file in $$D$$ begins with page 0. Ada answers that page 0 is not missing, because it can be found on page 1. It says what the program does if nothing is known about its input, and the row for $$\textsf{blank}_0$$ on page 1 says the same thing. So the pages $$1, 2, 3, \ldots$$ of a function are already a whole file (Figure 11).

<figure>
  <img src="{{ site.baseurl }}/images/posts/scott/11.png" alt="Figure 11: The pages of a function are the pages of a file. Only page 0 has to be looked up on page 1" loading="lazy">
  <figcaption>Figure 11: The pages of a function are the pages of a file. Only page 0 has to be looked up on page 1</figcaption>
</figure>

Ada looks for the sheet of paper from the beginning.

$$D \;=\; (D\to D)$$

None of the collections $$D_0, D_1, D_2,\ldots$$ is the same as its own functions, but $$D$$ is. The Skeptic looks at his own equation for a while, but he cannot find anything wrong with it.

## Will the mirror ever stop?

Now they can come back to the row that is still blank. They only have to look up the file of the mirror in itself. Cleo takes page 3 and looks for the row for page 2 of the mirror. In this row, it says what comes out if a program with this page 2 receives itself. But page 2 only has rows for pages 1. So she has to look for page 1 of the mirror there, and in this row, it says what comes out if a program with this page 1 receives itself. But page 1 only has rows for pages 0. So she has to look for page 0 of the mirror there. This page is $$\textsf{blank}_0$$, and in the row for $$\textsf{blank}_0$$, page 1 says $$\textsf{blank}_0$$. So nothing comes out, and the other two rows are blank too (Figure 12).

<figure>
  <img src="{{ site.baseurl }}/images/posts/scott/12.png" alt="Figure 12: What comes out if the mirror receives itself? Every page passes the question on to the page before" loading="lazy">
  <figcaption>Figure 12: What comes out if the mirror receives itself? Every page passes the question on to the page before</figcaption>
</figure>

If she begins with a later page, it only takes her longer to get to page 0. So every page of the result is blank. If the mirror stopped some day, says Cleo, this would be an observation, and it would have to be written on one of the pages. So it will never stop. She can also see now what it has been doing since this morning. The mirror started the mirror with the mirror as its input, and this program had to start the mirror with the mirror as its input again, and so on.

The Clerk asks what he should write in the row. Nobody has seen that the mirror does not stop, and nobody will ever see it. So he leaves the row blank, as it has been the whole day. But now he closes the file and puts it back into the register.

Cleo switches off the computer. On the way out, Ben says that they would never have found $$D$$ without the Skeptic, and the Skeptic replies that he was not trying to help. Then he asks how they know that the restaurant is still open. They do not know, and so they go there and look.

## Appendix: the two meanings of "continuous"

In the article, the files have an order. "$$x$$ is below $$y$$", which is written $$x\sqsubseteq y$$, means that everything that is in $$x$$ is also in $$y$$. If there is a series $$x_0\sqsubseteq x_1\sqsubseteq x_2\sqsubseteq\cdots$$, then there is a file $$x$$ that contains exactly what all of them contain together, and it is called their **limit**. For simplicity, we only speak about series here. The general definition uses so-called directed sets.

In the article, a set $$U$$ of files is open if for every file in it, finitely many rows are enough to see that it is in $$U$$. This means that for every $$x$$ in $$U$$ there is a file $$a\sqsubseteq x$$ with only finitely many rows, so that every file above $$a$$ is in $$U$$. Dana Scott defined the open sets in a different way, by two properties.

1. If $$x$$ is in $$U$$ and $$x\sqsubseteq y$$, then $$y$$ is in $$U$$.
2. If the limit of a series is in $$U$$, then some $$x_n$$ of this series is already in $$U$$.

For our files, both definitions lead to the same sets. Suppose first that finitely many rows are always enough. If $$x$$ is in $$U$$ and $$x\sqsubseteq y$$, then $$y$$ is above the same $$a$$ as $$x$$, and so it is in $$U$$. If the limit $$x$$ of a series is in $$U$$, then every row of $$a$$ is already in one of the files $$x_n$$. Because $$a$$ has only finitely many rows, there is an $$x_n$$ that contains all of them, and this $$x_n$$ is above $$a$$ and so in $$U$$.

Now suppose that $$U$$ has the two properties, and let $$x$$ be in $$U$$. We fill in the rows of $$x$$ one after another, and this gives a series of files with only finitely many rows, whose limit is $$x$$. By the second property, one of these files is already in $$U$$, and we take it for $$a$$. By the first property, every file above $$a$$ is in $$U$$. (For the files with pages, we take the first $$n$$ pages instead of the first $$n$$ rows.)

The article says that every observation about the output of a program is also an observation about its input. So finitely many rows in the file of the input must be enough for it. For a function $$f$$, this contains two conditions. The first one is that nothing in the output becomes wrong if something is added to the input, and this means that $$x\sqsubseteq y$$ implies $$f(x)\sqsubseteq f(y)$$. The second one is that nothing appears in the output only after infinitely many rows, and this means that $$f$$ takes the limit of a series $$x_n$$ to the limit of the series $$f(x_n)$$. We want to see that this is the same as being continuous for the topology.

**From the conditions to the topology.** Let $$V$$ be open, and let $$U$$ consist of all $$x$$ for which $$f(x)$$ is in $$V$$. If $$x$$ is in $$U$$ and $$x\sqsubseteq y$$, then $$f(x)\sqsubseteq f(y)$$, and so $$f(y)$$ is in $$V$$ and $$y$$ is in $$U$$. If the limit $$x$$ of a series $$x_n$$ is in $$U$$, then $$f(x)$$ is the limit of $$f(x_n)$$, and it is in $$V$$. So some $$f(x_n)$$ is in $$V$$, and $$x_n$$ is in $$U$$. So $$U$$ is open.

**From the topology to the conditions.** For every file $$z$$, let $$V_z$$ consist of all $$y$$ that are not below $$z$$. This set is open. If $$y$$ is not below $$z$$, then nothing above $$y$$ is below $$z$$, and if all $$x_n$$ are below $$z$$, then their limit is below $$z$$ too. Now let $$x\sqsubseteq y$$, and suppose that $$f(x)$$ is not below $$f(y)$$. We take $$z=f(y)$$. Then $$f(x)$$ is in $$V_z$$, and so $$x$$ lies in the open set of all inputs that $$f$$ takes to $$V_z$$. By the first property, $$y$$ lies in it too. But this would mean that $$f(y)$$ is not below itself. So the first condition holds.

For the second condition, let $$x$$ be the limit of a series $$x_n$$, and let $$z$$ be the limit of $$f(x_n)$$. By the first condition, all $$f(x_n)$$ are below $$f(x)$$, and so $$z\sqsubseteq f(x)$$. If $$f(x)$$ were not below $$z$$, then $$f(x)$$ would be in $$V_z$$, and so some $$f(x_n)$$ would be in $$V_z$$ as well. But all $$f(x_n)$$ are below $$z$$. So $$f(x)=z$$.

## Appendix: how the pages fit together

Let $$D_n$$ be the collection of all the ways to fill in page $$n$$. So $$D_0$$ contains $$\textsf{blank}_0$$ and $$\textsf{stops}_0$$, and $$D_{n+1}$$ contains all the continuous functions from $$D_n$$ to $$D_n$$. There are two functions between neighboring pages. We write $$e_n$$ for going up from $$D_n$$ to $$D_{n+1}$$, and $$p_n$$ for going down from $$D_{n+1}$$ to $$D_n$$.

- $$e_0(x)$$ is the page 1 that has $$x$$ in both rows, and $$p_0(f)=f(\textsf{blank}_0)$$.
- $$e_{n+1}(f)=e_n\circ f\circ p_n$$, and $$p_{n+1}(g)=p_n\circ g\circ e_n$$.

It can be checked page by page that $$p_n(e_n(x))=x$$, and that $$e_n(p_n(y))\sqsubseteq y$$. The way from page 2 down to page 1 is shown in Figure 9. A program with $$\textsf{waits}_1$$ on page 1 has $$\textsf{blank}_0$$ on page 0, because $$p_0(\textsf{waits}_1)=\textsf{waits}_1(\textsf{blank}_0)=\textsf{blank}_0$$. Going up and down again does not lose anything. Going down and up again leads to something that is below the thing at the beginning.

Let $$D$$ be the collection of all files. A file is a series $$x=(x_0,x_1,x_2,\ldots)$$, with $$x_n$$ in $$D_n$$ and $$p_n(x_{n+1})=x_n$$. If $$x$$ and $$y$$ are two such series, then $$x_{n+1}(y_n)$$ is in $$D_n$$. It can be regarded as a whole file, by going up and down from page $$n$$. These files form a series that goes up in the order, and its limit is the result of giving $$y$$ to $$x$$. So in general, page $$n+1$$ of $$x$$ and page $$n$$ of $$y$$ give a part of page $$n$$ of the result, and the later pages may add something to it. It can be checked that this function of $$y$$ is continuous. Different files also give different functions. If $$x$$ and $$x'$$ are different, then $$x_{n+1}$$ and $$x'_{n+1}$$ are different for some $$n$$, and so there is an element of $$D_n$$ for which they have different results.

In the other direction, let $$f$$ be a continuous function from $$D$$ to $$D$$. For every $$n$$, there is a function from $$D_n$$ to $$D_n$$ that regards an element of $$D_n$$ as a whole file, applies $$f$$, and takes page $$n$$ of the result. This function is page $$n+1$$ of the file of $$f$$. Every $$y$$ in $$D$$ is the limit of its pages $$y_0,y_1,y_2,\ldots$$, regarded as whole files. Because $$f$$ is continuous, $$f(y)$$ is determined by its values for these pages. So nothing of $$f$$ is lost, and the files in $$D$$ correspond exactly to the continuous functions from $$D$$ to $$D$$.

## Notes

- **The names.** The topology in the article is called the **Scott topology**, after Dana Scott. In 1969 he was looking for the meaning of the programs in the **lambda calculus**, a language that Alonzo Church invented in the 1930s, and in which every program receives a program and gives back a program. The collection $$D$$ is his first model of this language, and it is usually written $$D_\infty$$. He obtained the topology from the order of the files and from their limits. That open sets can be understood as observations was worked out later by others, above all by Michael Smyth, Samson Abramsky and Steven Vickers. The equation $$D=(D\to D)$$ means that every file belongs to exactly one continuous function, and every continuous function to exactly one file.
- **What can be observed.** If infinitely many open sets are put together, Cleo needs a rule that tells her which sets they are, before she can observe that a program is in one of them. The Scott topology does not ask for such a rule, and so it has more open sets than there are observations that can really be made. Every program is continuous, but there are continuous functions that no program can calculate.
- **The definition of a topology.** The full definition of a topology also says that the set of all points is open, and that the empty set is open. The first one belongs to an observation that can be made for every program, and the second one to an observation that can never be made.
- **The program from the cellar.** It multiplies all the numbers from $$1$$ up to its input. Such a program can be defined by using itself, because the result for $$5$$ is $$5$$ times the result for $$4$$. Its file can be written in rounds too, beginning with a blank file, and in every round the results of the round before are used. That this always works for continuous functions is known as Kleene's fixed-point theorem.
- **What the register does not say.** If two programs always give back the same results, they have the same file, even if one of them is much slower than the other.
- **Texts and programs.** The mirror receives another program itself, and it can only start it. It never sees a file, because the files only exist in the register. On a computer, a program can also receive the text of another program, as an interpreter does, and then it can look at every letter of it.
- **The mirror.** In the lambda calculus, the mirror is written as "$$\lambda x.\,x\,x$$", which means that it receives $$x$$ and gives $$x$$ to itself. If it receives itself, it has to do the same thing again and again. David Park proved that the file of this result is blank. If the way from page 0 up to page 1 is chosen differently, the result can be different.
- **Blank files.** In the article, a program whose file is blank on every page never stops. For the lambda calculus, this was proved in the 1970s by Martin Hyland and Christopher Wadsworth. There, "it never stops" means that nothing can be found out about a program, no matter which inputs it receives. So a program that receives an input and then runs forever has the same blank file as a program that runs forever from the beginning. In some languages, such as Haskell, these two can be told apart. Samson Abramsky and Luke Ong studied a model for this case, in which there is one more file below all the functions.
- **The answer "stops".** In the lambda calculus there are only functions, and no program has a file with $$\textsf{stops}_0$$ as its page 0. The model contains such a file all the same, because it contains all the continuous functions, and not only those that can be written down in the lambda calculus. In the article, "stops" is needed in order to ask the questions.

## References

- Alonzo Church, *The Calculi of Lambda-Conversion*, 1941
- Dana Scott, *Outline of a Mathematical Theory of Computation*, 1970
- Dana Scott, *Continuous Lattices*, 1972
- David Park, *The Y-combinator in Scott's lambda-calculus models*, 1976
- Christopher Wadsworth, *The relation between computational and denotational properties for Scott's $$D_\infty$$-models of the lambda-calculus*, 1976
- Michael Smyth, *Power domains and predicate transformers: a topological view*, 1983
- Samson Abramsky, *Domain theory and the logic of observable properties*, 1987
- Steven Vickers, *Topology via Logic*, 1989
- Samson Abramsky and Luke Ong, *Full Abstraction in the Lazy Lambda Calculus*, 1993
