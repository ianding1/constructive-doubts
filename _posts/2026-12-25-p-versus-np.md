---
layout: post
title: "P versus NP: Checking an Answer and Finding One"
subtitle: "If an answer is easy to check, must it be easy to find?"
description: "A dialogue about coloring a board, which explains the classes P and NP, reductions and NP-completeness, and why nobody has settled the question."
date: 2026-12-25 16:45:00 -0800
tags: [mathematics]
featured: true
---
Three friends, Ada, Ben and Cleo, are sitting at a table with a board in front of them. There are blocks on the board, and some of the blocks are connected by lines. The task is to color every block red, blue or yellow, in such a way that two blocks connected by a line never have the same color.

Ben has been working on it for a while. He has colored eight of the nine blocks, and he is stuck. The last block is connected to a red one, a blue one and a yellow one, so there is no color left for it (Figure 1, middle). He starts again from the beginning, and gets stuck somewhere else.

Then somebody passes him the same board, colored completely. Ben gives it to the Clerk, who checks things by a book of rules. The Clerk puts his finger on the first line and looks at its two ends, which have different colors. He goes on to the next line. After fourteen lines he says that the coloring is correct (Figure 1, right).

<figure>
  <img src="{{ site.baseurl }}/images/posts/p-versus-np/1.png" alt="Figure 1: The board, an attempt by Ben, and a correct coloring" loading="lazy">
  <figcaption>Figure 1: The board, an attempt by Ben, and a correct coloring</figcaption>
</figure>

Finding the coloring took Ben a long time, and checking it took the Clerk a moment. Many other puzzles are like this. Nevertheless, the friends suspect that the difference is only a lack of skill, and that somebody who knows the right method would find the coloring quickly too. They make a claim:

> Every problem whose answers are easy to check is also a problem whose answers are easy to find.

The Skeptic, who is sitting with them, does not believe this. He opens his notebook, writes down the claim, and adds next to it that a proof is still owed.

<!--more-->

## Trying everything

Ben says that there is certainly a method that always works. We can try every coloring, one after another, and let the Clerk check each of them. If there is a correct one, we will come to it.

The Skeptic asks how many colorings there are. The first block has three possible colors. For each of these, the second block also has three, which makes nine. Every additional block multiplies the number by three, so for $$n$$ blocks there are $$3^n$$ colorings. For the nine blocks on the table this is $$19683$$, which would take a few days by hand.

Cleo builds a machine instead. It tries a billion colorings every second, and it finishes Ben's board before she has taken her hand off the switch. The Skeptic puts a board with 20 blocks into it, and it needs a few seconds. For 30 blocks it needs more than two days. For 40 blocks it needs nearly four hundred years.

Cleo goes away, and comes back with a machine that is a thousand times as fast. Now the board with 40 blocks takes less than five months. The Skeptic looks at it with respect, and adds six more blocks to the board. The machine needs almost three hundred years again (Figure 2).

<figure>
  <img src="{{ site.baseurl }}/images/posts/p-versus-np/2.png" alt="Figure 2: A machine that is a thousand times as fast gains about six blocks (the time is on a logarithmic scale)" loading="lazy">
  <figcaption>Figure 2: A machine that is a thousand times as fast gains about six blocks (the time is on a logarithmic scale)</figcaption>
</figure>

Cleo is ready to build a third machine. Ada asks her to work out first what she would gain. Six more blocks multiply the number of colorings by $$3^6=729$$, so whenever the machine becomes a thousand times as fast, Cleo can add about six blocks. The boards that people really need to color can have thousands of them. Cleo puts her tools away.

The Skeptic wants to know whether the Clerk has the same difficulty. The Clerk says that he has not. He looks at every line once, and two blocks are connected by at most one line, so a board with $$n$$ blocks has fewer than $$n^2$$ lines. For 40 blocks he checks fewer than $$1600$$ lines, and for 80 blocks fewer than $$6400$$. When the board becomes twice as large, he has at most about four times as much to do.

## What does "easy" mean?

The Skeptic remarks that the claim uses the word "easy" twice, and nobody has said what it means. It cannot mean "takes less than an hour", because that would depend on the machine and on the size of the board. Ada suggests that they look at how the work grows as the board grows.

If the number of steps for size $$n$$ is never more than some fixed power of $$n$$, such as $$n^2$$ or $$n^3$$, multiplied by a constant, then we say that the method runs in **polynomial time**. The Clerk's method of checking is of this kind. Cleo's machine is not, because $$3^n$$ grows faster than every fixed power of $$n$$, however large the power is (Figure 3).

<figure>
  <img src="{{ site.baseurl }}/images/posts/p-versus-np/3.png" alt="Figure 3: The number of steps for boards of different sizes" loading="lazy">
  <figcaption>Figure 3: The number of steps for boards of different sizes</figcaption>
</figure>

From now on "easy", "quick" and "fast" will all mean "in polynomial time". The Skeptic objects that $$n^{100}$$ steps are also polynomial, and nobody would call this fast. Ada agrees that the definition is not perfect. But it has one great advantage, which is that it does not depend on the details of the machine. If a method is polynomial on Cleo's first machine, it is polynomial on her second machine too. And when a polynomial method is found for a problem that people care about, the power is usually small.

A question that can be answered with yes or no is called a **decision problem**. "Can this board be colored with three colors?" is one. The decision problems that can be solved in polynomial time form a class, which is called **P**.

The Skeptic asks what such an answer is good for. If a machine tells him only that a coloring exists, he still does not know what it looks like. Ada says that he should ask the machine more than once. Suppose that it has said yes. She paints the first block red, and asks whether the rest of the board can still be colored. If the machine says no, she tries blue, and then yellow, and one of the three must work. She keeps this color, and does the same with the next block. At the end every block has a color, and the machine has never said anything but yes or no.

The Skeptic counts the questions. There are at most three for each block, so if every answer comes quickly, the coloring is found quickly too. He has no objection, and from now on we can keep to questions with a yes or no.

## Two colors

Ben is discouraged. There are $$3^n$$ colorings, he says, nobody can go through all of them, and so the problem cannot be easy. The Skeptic is about to agree.

Ada asks about a board with only two colors, red and blue. There are $$2^n$$ colorings, which is also far too many to try, but nobody has to try them. If one block is red, the blocks connected to it must be blue, the blocks connected to those must be red, and so on (Figure 4, left). Either this colors everything that is connected to the first block, or two connected blocks receive the same color, as on a ring of five blocks. In that case there is no coloring, because every step was forced (Figure 4, right). So coloring with two colors is in P.

<figure>
  <img src="{{ site.baseurl }}/images/posts/p-versus-np/4.png" alt="Figure 4: With two colors, the first block decides all the others" loading="lazy">
  <figcaption>Figure 4: With two colors, the first block decides all the others</figcaption>
</figure>

The Skeptic does not agree with Ben after all. A large number of possibilities, he says, shows only that trying is a bad method, and not that there is no better one. He writes this down in his notebook.

Ben asks whether Ada's method also works with three colors. She tries it. The blocks connected to a red one may now be blue or yellow, so she has to choose, and a wrong choice may be noticed only much later. If there is another method, the friends do not know it.

## Checking

The Skeptic turns back to the page with the claim and reads it out again: every problem whose answers are easy to check is also a problem whose answers are easy to find. So far they have talked only about finding, he says. What does it mean to check an answer, and who is supposed to do what?

The Clerk answers first. He does not solve problems, he says, and he does not look for colorings. If somebody gives him one, he checks it, and then he either accepts it or does not. For this he needs only polynomial time.

Then the finding is left to us, says Ben. The friends have to give the Clerk something that shows that the answer is yes. It is called a **certificate**, and for the board it is a coloring. The Clerk does not ask how they found it. They may use any method, take as long as they need, or simply guess (Figure 5).

<figure>
  <img src="{{ site.baseurl }}/images/posts/p-versus-np/5.png" alt="Figure 5: The friends find a certificate, and the Clerk checks it" loading="lazy">
  <figcaption>Figure 5: The friends find a certificate, and the Clerk checks it</figcaption>
</figure>

The decision problems for which the work can be divided in this way form the class **NP**. Two things are required of such a problem. If the answer is yes, there must be a certificate that the Clerk accepts, and it must be short enough to be read in polynomial time. If the answer is no, then there must not be any certificate that he accepts, so the friends cannot convince him of something false.

Ben gives the Clerk a coloring in which two connected blocks are both red, and the Clerk does not accept it. Then the answer is no, says Ben. The Clerk replies that he has not said this. He has checked one coloring, and it is wrong. Whether there is a correct one is for the friends to find out.

Cleo supposes that NP stands for "not polynomial". It does not, says Ada. It comes from "nondeterministic polynomial time", which refers to an imaginary machine that guesses a certificate and then checks it. In fact every problem in P is also in NP. In that case the quick method itself can serve as the check, and there is nothing left for the friends to find. With these two names the claim becomes very short:

$$\mathsf{P}=\mathsf{NP}.$$

The Skeptic asks what the friends should give the Clerk when a board cannot be colored. There is nothing they can give him, says Ada. He accepts only a certificate for a yes, and here there is none. If they want to convince him of the **no**, they have to ask the opposite question, whether it is impossible to color the board. This is a different problem, and it needs a different kind of certificate. It is not enough to tell him that they have searched for a long time without success, because a coloring may still exist that they have not found. They need a reason which shows that no coloring at all can be correct.

With two colors there is always such a reason, says Ada, because the forced steps lead to two connected blocks of the same color. For three colors, the Skeptic draws a board, and Ben finds a reason too. The board contains four blocks that are all connected to each other, and they would need four different colors (Figure 6, left). The Skeptic draws a second board, in which five blocks form a ring and a sixth is connected to all of them. The block in the middle uses one color, so only two are left for the ring, and two are not enough for a ring of five blocks (Figure 6, right). This is a different reason from the first.

<figure>
  <img src="{{ site.baseurl }}/images/posts/p-versus-np/6.png" alt="Figure 6: Two boards that cannot be colored, for different reasons" loading="lazy">
  <figcaption>Figure 6: Two boards that cannot be colored, for different reasons</figcaption>
</figure>

Then he draws a third board, which is much larger, and asks for a short reason again. This time nobody finds one. The reason may be spread over the whole board, and it is not known whether there is always a short one. So a "yes" and a "no" are not alike, says Ada. One correct coloring is enough for a "yes", while a "no" is a statement about all colorings.

Cleo asks whether at least a "yes" can always be checked quickly. The Skeptic says that it cannot. Suppose that we are given a program and want to know whether it will ever stop. It has been known since the work of Alan Turing in 1936 that no method can answer this question for every program, not even a slow one. But everything in NP can be solved by the slow method of trying all certificates, so this question is not in NP. Then our claim does not speak about it, says Ada.

## Changing one problem into another

Cleo has become tired of boards, and she takes up something practical. A school wants to hold five exams, and there are three sessions, in the morning, at noon and in the afternoon. Some students take two of the exams, and these two must not be held in the same session. Is there a timetable?

It is easy to check whether a timetable works, so this problem is in NP. Cleo begins to build a machine for it. Halfway through, she stops and laughs. She draws one block for each exam. When some student takes two exams, she connects the two blocks with a line. The three sessions are the three colors (Figure 7). Two connected blocks must have different colors, and this says exactly that two exams with a common student must be in different sessions. The board can be colored if and only if there is a timetable.

<figure>
  <img src="{{ site.baseurl }}/images/posts/p-versus-np/7.png" alt="Figure 7: A timetable for exams becomes a board" loading="lazy">
  <figcaption>Figure 7: A timetable for exams becomes a board</figcaption>
</figure>

So she does not need a new machine. If somebody ever finds a fast machine for boards, she can use it for timetables. She only has to put a small converter in front of it, which reads the list of students and draws the board.

Ada asks what the converter has to guarantee. It must be fast, says Cleo, and the answer must stay the same, so that a yes remains a yes and a no remains a no. This is called a **reduction** from the timetable problem to the coloring problem. If problem $$A$$ can be reduced to problem $$B$$ in this way, then a fast method for $$B$$ gives a fast method for $$A$$. In this sense $$B$$ is at least as hard as $$A$$.

The Skeptic says that this is very nice, but the friends have been lucky. Timetables happen to look like boards. The claim is about **every** problem in NP, and there are infinitely many of them. Some are about numbers, some about routes, and some have not been thought of yet. Do the friends intend to go through all of them?

Cleo would be willing to start. Ada looks for something that all these problems have in common, and she finds only one thing. They have nothing to do with each other, except that in every case the Clerk can check the answer.

## The Clerk on the board

Ben has been watching the Clerk, who writes something on a sheet of paper at every step. He says that the Clerk himself is what these problems have in common. So perhaps they should not try to draw the problems. They should draw the Clerk.

The others ask him what he means. He begins with a very small board, which has three blocks, A, B and C, two lines, and only two colors (Figure 8, left). He asks the Clerk to check a coloring of it, and to write down every step.

The Clerk writes a numbered list of marks, and each mark is the answer to a question, either "yes" or "no" (Figure 8, right). The first three answers he reads from the board. After this he looks only at marks that are already on the sheet, and gets the next one by one of three rules:

- **not**: write "yes" if the mark is "no", and "no" if it is "yes";
- **and**: write "yes" if both marks are "yes", and otherwise "no";
- **or**: write "yes" if at least one of the marks is "yes", and otherwise "no".

The Skeptic points to mark 7, where the Clerk has written that A and B are different. None of the three rules says anything about being different, so he asks how the Clerk found this out.

The Clerk explains that he needed two facts. The first is that at least one of the two blocks is blue, and he wrote this down as mark 4. The second is that they are not both blue, and this is mark 6. If both of these are true, then exactly one of the two blocks is blue, so their colors are different. This is why he used the rule **and** on marks 4 and 6 to get mark 7.

He did the same for B and C, and the result is mark 11. At the end he used the rule **and** once more, on marks 7 and 11. This gave him mark 12, which says whether the whole coloring is correct.

<figure>
  <img src="{{ site.baseurl }}/images/posts/p-versus-np/8.png" alt="Figure 8: The Clerk checks a small coloring and writes down every step" loading="lazy">
  <figcaption>Figure 8: The Clerk checks a small coloring and writes down every step</figcaption>
</figure>

For three colors, or for a different problem, the sheet becomes longer, but every step is of the same kind. Ada adds that the chips in our computers work in exactly this way, so whatever a computer can check, the Clerk can check with these rules too.

Now Ben says that the sheet can also be read backwards. The Clerk begins with a coloring at the top, and at the bottom he finds out whether mark 12 is "yes". But we can also begin at the bottom. We demand that mark 12 is "yes", and then we ask which answers at the top would lead to it.

The Skeptic tries this on an empty sheet. He writes "yes" for mark 12. This mark comes from marks 7 and 11 by the rule **and**, so both of them must be "yes" as well. For the same reason, marks 4 and 6 must be "yes", because mark 7 comes from them. But when he arrives at marks 1 and 2, he knows only that one of them is "yes" and the other is "no". The sheet does not tell him which one, so he has to choose. If he manages to fill in the whole sheet in this way, then the first three marks give him a coloring that the Clerk accepts.

Cleo asks how such a puzzle can be solved. Ben does not know a quick way either. But he can turn it into a coloring problem, he says, and then a fast machine for boards would solve this puzzle too. Every mark on the sheet becomes a block on a new board, blue for "yes" and red for "no", and the rules become lines, which allow only the colors that the Clerk would have written.

He begins with three blocks that are all connected to each other. Nobody has to paint them, because the lines alone make sure that they have three different colors. Ben calls them blue, red and yellow, and this is his **palette** (Figure 9, top left). The palette can be used to give a color to another block. Suppose that Ben already knows that some mark must be "yes", so its block must be blue. He connects this block to the red one and the yellow one of the palette, and then blue is the only color that is left for it (Figure 9, top right). If he does not know the answer yet, he connects the block only to the yellow one. Then it can still be blue or red, but it cannot be yellow. The Skeptic asks what a yellow block would mean. It has no meaning on the sheet, says Ben, and this is why the block of a mark must never be yellow. He needs the third color only to make the rules work.

For the rules, Cleo uses the symbols of electric circuits (Figure 9, bottom). The marks that a rule uses are on the left of the symbol, and the mark that it produces is on the right. The gray shape shows the blocks and lines inside. For the rule **not**, it is enough to connect the two marks with a line, because then they must have different colors. The rules **and** and **or** need four additional blocks each, and the appendix explains how they work. Although the drawing looks like a circuit, no current flows through it. The lines only make sure that the mark on the right has the color that the rule demands.

<figure>
  <img src="{{ site.baseurl }}/images/posts/p-versus-np/9.png" alt="Figure 9: The palette, how a block takes a color from it, and the three rules as components" loading="lazy">
  <figcaption>Figure 9: The palette, how a block takes a color from it, and the three rules as components</figcaption>
</figure>

With these components Ben draws the whole sheet as a circuit (Figure 10). Block 12 must be "yes", so he connects it to the palette in such a way that it can only be blue. For blocks 1 to 3 he does not demand any color, because these are the answers that they are looking for. The Clerk would go through this drawing from the left to the right. Somebody who is looking for a coloring begins at block 12 and goes to the left, and this is the same task as filling in the sheet backwards. So the board can be colored if and only if there is a coloring of A, B and C that the Clerk accepts.

<figure>
  <img src="{{ site.baseurl }}/images/posts/p-versus-np/10.png" alt="Figure 10: The Clerk's sheet as a circuit. The Clerk and the friends use it in opposite directions" loading="lazy">
  <figcaption>Figure 10: The Clerk's sheet as a circuit. The Clerk and the friends use it in opposite directions</figcaption>
</figure>

The same can be done for every other problem in NP, says Ben, because there the Clerk has a sheet too. At the top of the sheet are the question and the certificate. The question is known from the beginning, so its blocks get their colors from the palette. The certificate is what the friends are looking for, so its blocks can still be blue or red. At the bottom of the sheet is the decision of the Clerk, and its block must be blue. Then the board can be colored if and only if there is a certificate that the Clerk accepts, and this means that the answer to the question is yes.

The Skeptic is afraid that such a board might be too large to draw. But the Clerk needs only polynomially many steps, because that is what NP means, and each step becomes one component with a fixed number of blocks. So the board can be drawn quickly, and **every** problem in NP can be reduced to coloring a board with three colors. The Skeptic goes through the argument again and finds nothing wrong.

The Clerk has been studying the drawing in the meantime. He confirms that it describes what he does, except that one line is missing in the lower left corner. Ben adds it.

## NP-complete

A problem is called **NP-complete** if it has two properties. It is in NP itself, and every problem in NP can be reduced to it in polynomial time. Coloring with three colors has the first property, because the Clerk can check a coloring, and Ben has just shown that it has the second. So it is NP-complete.

Cleo is delighted. She no longer needs a machine for every problem in NP. If she can build one fast machine for boards, it will do for all of them, because she only has to put the right converter in front of it. The Skeptic is satisfied too, for the opposite reason. If he can prove that this single problem has no fast method, then the claim is false. The whole question now depends on the kind of puzzle that Ben began with.

The Skeptic asks whether there is something special about boards. Cleo says that she can answer this quickly. She takes out her drawing of the exams and uses it in the other direction. Given any board, she makes an exam out of every block, and for every line she invents a student who takes the two exams at its ends. So every board can be changed into a list of exams, and there is a timetable if and only if the board can be colored. Since every problem in NP can be reduced to boards, and boards can be reduced to exams, every problem in NP can be reduced to exams. The timetable problem is NP-complete as well.

The Skeptic notices that the direction matters. Her first drawing changed exams into boards, and it showed that exams are not harder than boards. Only the second one, which changes boards into exams, shows that exams are at least as hard.

Ben remarks that this was much less work than his own proof. That is because I could use yours, says Cleo. Many others have done the same since then. Thousands of problems have been found to be NP-complete, and they come from many different fields. Sudoku is one of them, if we allow grids of any size. Another is the question whether there is a round trip through a list of cities that is not longer than a given length. Outwardly they have nothing in common, but a fast method for any one of them would solve all the others.

Ada draws the two pictures that are now possible (Figure 11). If the claim is false, the NP-complete problems lie inside NP and completely outside P. If a single one of them lies in P, then everything in NP does, and the two classes are the same.

<figure>
  <img src="{{ site.baseurl }}/images/posts/p-versus-np/11.png" alt="Figure 11: Two possible pictures of P and NP" loading="lazy">
  <figcaption>Figure 11: Two possible pictures of P and NP</figcaption>
</figure>

## If the claim were true

The Skeptic asks what would change if the claim were true. Suppose that somebody has found a fast machine for boards. He can see that the school would get its timetable sooner, but he does not see why so many people should care about this.

Cleo has already made a list of what she would do with such a machine. It begins with delivery routes and the arrangement of the warehouse. Ada says that the most important thing is missing from the list. She reminds them of the proof that Ben has just found, which shows that every problem in NP can be reduced to boards. She asks him whether it was easy to find.

It was not, says Ben. For a long time none of them knew where to begin, and he had the idea only when he was watching the Clerk. Then Ada asks the Clerk whether the proof was easy to check. The Clerk says that this is what he does on all other days. When a proof is written out in full, he goes through it line by line, and sees whether each line follows from the earlier ones by the rules. It takes some patience, but he does not need any ideas for it.

Then it was the same as with the board at the beginning, says Ada. The proof was hard to find and easy to check. This gives her an idea. If the machine can find colorings, perhaps it can also find proofs, and then it could do the work that the three of them have always done themselves.

But the machine can help only with problems in NP, so she first has to turn the search for a proof into such a problem. She writes down the following question: "Does this statement have a proof with at most one thousand pages?" If the answer is yes, the proof itself is a certificate, and the Clerk can check it in polynomial time. So this question is in NP, if we count the thousand pages as a part of its size.

By Ben's construction, the question can be changed into a board (Figure 12). Some of the blocks stand for the statement, and they get their colors from the palette, because the statement is known. Other blocks stand for the thousand pages, and their colors are not known yet. If the machine finds a coloring of the whole board, then the colors of these blocks can be read as the text of a proof.

<figure>
  <img src="{{ site.baseurl }}/images/posts/p-versus-np/12.png" alt="Figure 12: Looking for a proof becomes coloring a board" loading="lazy">
  <figcaption>Figure 12: Looking for a proof becomes coloring a board</figcaption>
</figure>

The Skeptic asks why it should be one thousand pages. The shortest proof may be longer, and nobody can know this in advance. Ada agrees that nobody can tell her the right number. But if the machine says no, she can ask again with two thousand pages, then with four thousand, and so on. If there is a proof, she will come to it at some point, and as long as the proof is not extremely long, this will not take much time.

And if there is no proof, asks the Skeptic, however many pages she allows? Then the statement may be false, says Ada, so she should also ask the machine about the opposite statement. If one of the two has a proof, she will find it as long as she keeps trying.

The Skeptic reminds her that there are also statements which can be neither proved nor disproved from the usual axioms. Ada agrees that the machine cannot help with these. It would say no to both questions every time, however long she keeps trying. But if a statement can be proved or disproved at all, she will find out at some point, and if the proof is not too long, she will find out quickly.

It becomes quiet at the table. If the claim is true, a machine could find in a short time the proofs on which people now spend years, and it would not even need to understand what the statements are about.

The Skeptic is the first to speak. He says that this is one more reason not to believe the claim. He may be right, but the Clerk reminds him that a consequence which is hard to believe is not a proof that the claim is false.

## The Skeptic's turn

Until now the friends had to prove everything they said, and the Skeptic looked for mistakes. But if he believes that the claim is false, says Ben, then this is a claim too, and he has to prove it.

The Skeptic agrees that this is fair. Thanks to Ben, he also knows what he has to do. He does not need to think about all the problems in NP. It is enough to show that there is no fast method for coloring boards with three colors.

He begins with the number of colorings. There are $$3^n$$ of them, and no machine can go through them all, so there is no fast method. Ada puts the board with two colors on the table. This one also has far too many colorings, and they found a fast method for it, because they did not have to go through them. The Skeptic turns back a few pages in his notebook and finds that he wrote this down himself.

So he tries something else. He takes the methods that the friends know, one after another, and for each of them he draws a board on which it takes far too long. Cleo agrees with every one of his boards. But this shows only that these methods are slow, she says, and tomorrow somebody may think of a new one. The Skeptic sees that this is the real difficulty. He has to say something about **every** possible method, including those that nobody has thought of yet.

Ben asks whether such a thing can be proved at all. It can, says the Skeptic, and it has been done for some problems that are even harder than the ones in NP. But those proofs do not work for boards, and nobody has found one that does.

He has one argument left. People have been looking for a fast method for more than fifty years. They have tried it with thousands of NP-complete problems, and a success with any one of them would have been enough. If there were such a method, somebody would have found it by now. The friends have to admit that they find this quite convincing.

The Clerk looks through his book from the first page to the last, and says that he cannot accept it. That nobody has found a method does not prove that there is none. At the beginning Ben did not find a coloring for his board, and yet there was one. So the claim has not been proved, and it has not been disproved either.

The Skeptic opens his notebook at the page with the claim, where it says that a proof is still owed. Below it he writes the opposite claim, with the same remark, and after a moment he puts his own name next to it.

## Closing

Looking back, the discussion began with one puzzle, and it turned out to contain all the others. Because checking consists of small steps, and each step can be drawn with a few blocks, a board with three colors can express every problem whose answers can be checked quickly. So the question whether finding is harder than checking has become a question about a single puzzle. This question has a precise form, and still nobody has been able to answer it.

Most researchers side with the Skeptic and believe that $$\mathsf{P}\neq\mathsf{NP}$$. In practice this means that when a problem turns out to be NP-complete, people stop looking for a fast method that always gives the exact answer. They look for methods that work well on the cases they really meet, or that give a solution which is nearly the best.

As they are putting the blocks away, Ben says that it is a pity. If the Skeptic is right, there will always be puzzles whose answers are easy to check, but that nobody can solve in time. Cleo is not so sure that it is a pity. She has just put her diary into a box with a lock on it. It should be easy to see whether a key fits, she says, and she would be quite happy if nobody could find the key.

The Skeptic looks at the box with interest. That is another story.

## Appendix: inside the components

The article explained the component **not**. Here are **or** and **and**. As before, blue stands for "yes" and red for "no". The marks $$x$$, $$y$$ and $$w$$ are connected to the yellow block of the palette, so each of them is blue or red.

**The component "or".** It has four additional blocks, which form two pairs (Figure 9, bottom right). The blocks of each pair are connected to each other.

In the first pair, one block is connected to $$x$$ and $$w$$, and the other to $$y$$ and $$w$$. Suppose that $$x$$ and $$y$$ have the same color, and $$w$$ has the other one. Then each block of the pair is connected to a blue one and a red one, so both of them must be yellow. But they are connected to each other, so this is not possible (Figure 13, left). If $$x$$ and $$y$$ are the same, $$w$$ must therefore be the same as both of them.

In the second pair, one block is connected to $$x$$ and $$y$$, and the other to $$w$$ and to the blue block of the palette. Suppose that $$x$$ and $$y$$ are different. Then the first block of the pair must be yellow, so the second is not yellow. It is not blue either, because of the palette, and so it is red. Then $$w$$ cannot be red, and it must be blue (Figure 13, right).

<figure>
  <img src="{{ site.baseurl }}/images/posts/p-versus-np/13.png" alt="Figure 13: What the two pairs of blocks do in the component &quot;or&quot;" loading="lazy">
  <figcaption>Figure 13: What the two pairs of blocks do in the component &quot;or&quot;</figcaption>
</figure>

Together, this is the rule **or**. If $$x$$ and $$y$$ are both "yes" or both "no", then $$w$$ gives the same answer, and if they are different, $$w$$ is "yes". In each of these cases, the four additional blocks can really be colored, which can be checked directly.

**The component "and".** Only one line is different. The second pair is connected to the red block of the palette, and not to the blue one. If $$x$$ and $$y$$ are the same, $$w$$ is still the same as both of them, but if they are different, $$w$$ is now "no". This is the rule **and**.

So each component has only a fixed number of blocks, as Ben said.

## Notes

- **From yes or no to a coloring.** In the article, Ada paints some blocks and asks whether the rest can still be colored. The machine, however, accepts only boards on which nothing has been painted, so she has to express the colors by lines. She adds a palette, that is, three new blocks that are all connected to each other, and calls them red, blue and yellow. To say that a block is red, she connects it to the blue one and the yellow one. The result is an ordinary board, and it can be colored exactly when the original board has a coloring in which this block is red, up to an exchange of the colors. For $$n$$ blocks, at most $$3n$$ questions are needed. Something similar works for every problem in NP: if P and NP are equal, then certificates can also be found quickly, and not only shown to exist.
- **NP-hard.** A problem is called NP-hard if every problem in NP can be reduced to it, whether or not it is in NP itself. So a problem is NP-complete if it is NP-hard and also in NP. The question whether a program will stop is NP-hard, but it is not NP-complete.
- **Checking a "no".** The problems whose "no" is easy to check form a class called coNP. Whether NP and coNP are the same is not known either. If they are different, then P and NP are different too.
- **Outside NP.** The question about programs cannot be solved at all. There are also questions that can be solved, but for which it has been proved that they are not in NP. One of them is whether two regular expressions describe the same set of texts, if the expressions may use an abbreviation for writing something twice. Albert Meyer and Larry Stockmeyer showed this in 1972.
- **The steps of the Clerk.** With three colors, the Clerk asks two questions about every block, whether it is blue and whether it is red. If both answers are "no", the block is yellow, and he must also make sure that they are not both "yes". The drawing in the article is made for questions of one fixed size, because the number of steps depends on the size. For each question, the converter first works out how large the drawing has to be, and then draws it. This also takes polynomial time.
- **History.** That there are NP-complete problems was proved by Stephen Cook in 1971, and independently by Leonid Levin, who published it in 1973. They used other problems than the board. Richard Karp showed in 1972 that 21 well-known problems are NP-complete. For boards with three colors, the result is due to Larry Stockmeyer.
- **Problems that are harder.** One example is the game of chess on boards of any size, with correspondingly many pieces. Aviezri Fraenkel and David Lichtenstein proved in 1981 that no polynomial method can find out for every position whether White can force a win. This does not decide the question of P and NP, because the problem is probably not in NP. To show that White can win, one good move is not enough. A certificate would need an answer to every possible reply of Black, and no short way of writing this down is known. For the usual board with 64 squares there are only finitely many positions, so the question of how the work grows does not arise.
- **Finding proofs.** In 1956, Kurt Gödel wrote a letter to John von Neumann in which he asked how quickly a machine could decide whether a statement has a proof of a given length. He remarked that a fast method would have consequences of the greatest importance. This was fifteen years before the question of P and NP was stated in its present form. The number of pages cannot be left out of the question. There is no method that finds out for every statement whether it has a proof of any length, and therefore there is also no method that calculates from a statement how many pages would be enough.
- **Undecidable statements.** A statement that can be neither proved nor disproved is called undecidable, and this depends on the axioms. A famous example is the continuum hypothesis, which is about the sizes of infinite sets. Gödel showed in 1931 that such statements exist for every consistent system of axioms that is strong enough for arithmetic, if there is a method for recognizing the axioms. For the continuum hypothesis and the usual axioms of set theory, Gödel showed in 1940 that it cannot be disproved, and Paul Cohen showed in 1963 that it cannot be proved, in both cases if the axioms are consistent. The word "undecidable" is also used for a decision problem that no method can solve for all inputs, such as the question whether a program will stop. This is a different meaning, although the two are related.
- **Why some methods fail.** Theodore Baker, John Gill and Robert Solovay showed in 1975 that an important group of arguments, among them the ones used for chess, cannot decide the question. Other barriers of this kind have been found since.
- **Hard in general, and hard in practice.** For an NP-complete problem, no fast method is known that works for all cases. Many boards that come up in practice can be colored quickly by programs that are written with care. For a lock, on the other hand, it is not enough that some cases are hard. Almost every key must be hard to find, and it is not known whether this follows from $$\mathsf{P}\neq\mathsf{NP}$$.
- Since the year 2000, the Clay Mathematics Institute has offered a prize of one million dollars for a proof in either direction.

## References

- Alan M. Turing, *On Computable Numbers, with an Application to the Entscheidungsproblem*, 1936
- Stephen A. Cook, *The Complexity of Theorem-Proving Procedures*, 1971
- Richard M. Karp, *Reducibility Among Combinatorial Problems*, 1972
- Michael R. Garey, David S. Johnson, Larry Stockmeyer, *Some Simplified NP-Complete Graph Problems*, 1976
- Aviezri S. Fraenkel, David Lichtenstein, *Computing a Perfect Strategy for n × n Chess Requires Time Exponential in n*, 1981
- Michael Sipser, *Introduction to the Theory of Computation*
- Sanjeev Arora, Boaz Barak, *Computational Complexity: A Modern Approach*
