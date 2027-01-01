---
layout: post
title: "Homotopy Type Theory, Part 1: Proofs of Equality and the Univalence Axiom"
subtitle: "Why can't a computer see that a+b is b+a?"
description: "Dependent types, equality types, path induction and the univalence axiom, starting from a machine that joins two rows of blocks."
date: 2026-12-25 00:02:00 -0800
tags: [types]
featured: true
series: type-theory
part: 1
short_title: "Proofs of Equality and the Univalence Axiom"
---
Three friends, Ada, Ben and Cora, are sitting at a table with two rows of square blocks in front of them. Row 1 has $$a$$ blocks and Row 2 has $$b$$ blocks. They have made a claim:

> It is possible to build a machine that joins Row 1 and Row 2 into a single row of $$a+b$$ blocks.

They intend to prove it in the most direct way, by actually building the machine. The fourth person at the table, known to everyone as the Skeptic, listens to claims and looks for what is wrong with them. If he can show that a machine is not built correctly, it proves nothing. The friends agree that each of them will build a machine, and that every machine has to survive his questions.

Ada goes first. Her machine puts Row 1 in front and attaches Row 2 behind it. The Skeptic finds nothing wrong.

Ben is next. He has misread the claim and mixed up the order, so his machine puts Row 2 in front and attaches Row 1 behind it. The Skeptic objects at once: "The claim says $$a+b$$ blocks. This machine makes $$b+a$$ blocks, so it is not the right machine." (Figure 1)

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/1.png" alt="Figure 1: Two of the machines" loading="lazy">
  <figcaption>Figure 1: Two of the machines</figcaption>
</figure>

Ben does not accept this. Both machines use the same blocks, with none added and none lost. Surely $$a+b$$ and $$b+a$$ are the same number? Since the two of them cannot agree, they turn to the Clerk, who keeps a book of rules and goes strictly by the book. He checks whatever the rules say, and he never uses his own judgment. He looks through his rules and answers that, by his way of checking, he cannot see that these two numbers are the same. The Skeptic's objection stands, unless Ben can prove that they are equal.

The Clerk in this story is really a kind of computer program called a **proof assistant**. Well-known examples are Lean, Rocq (formerly called Coq) and Agda. Mathematicians use them to check proofs and make sure that there are no gaps. The strength of these programs is exactly that they never use their own judgment. If something is not in the rules, they will not accept it, however reasonable it sounds. The rules they follow are called **type theory**. The classic version, called MLTT for short, was created by the Swedish logician Per Martin-Löf in the 1970s.

In this article, we follow the friends and work out these rules step by step. Ben has to find a proof that connects $$a+b$$ and $$b+a$$. Cora, who comes after him, will make an even stranger mistake, and to repair it she will propose a new rule. The rule is very useful, but it leads to a puzzling question, and for a while, it seems to put the whole theory in danger.

<!--more-->

## Types and elements

When the Clerk checks something, he looks at its **type**. A type says what kind of thing something should be, and the things that belong to a type are called its **elements**. To say that $$x$$ is an element of the type $$A$$, we write

$$x:A.$$

We begin with two very simple types, the square $$\square$$ and the triangle $$\triangle$$. Each has two elements, a red one and a blue one:

$$\textcolor{red}{\blacksquare},\ \textcolor{blue}{\blacksquare}:\square,\qquad \textcolor{red}{\blacktriangle},\ \textcolor{blue}{\blacktriangle}:\triangle.$$

If a triangle is needed somewhere and a square is handed in, the types do not match, and it is sent back. The type says nothing about whether it should be red or blue, so either color is accepted.

Simple types can be combined into more complex ones. There are four basic ways to do this (Figure 2):

- $$\square\times\triangle$$: an element is a pair, one square and one triangle.
- $$\square+\triangle$$: an element is either a square or a triangle, together with a statement of which one it is.
- $$\square\to\triangle$$: an element is a machine. Whenever a square goes in, a triangle comes out. Such a machine is a **function**.
- $$\bot$$: a type with no elements at all, called the **empty type**. It may seem useless, but later it will serve as a warning sign.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/2.png" alt="Figure 2: Four basic kinds of type" loading="lazy">
  <figcaption>Figure 2: Four basic kinds of type</figcaption>
</figure>

The words in the bottom row of the figure come from logic. Types can describe blocks and machines, but they can also express mathematical statements, and then a proof of the statement is an element of the type. To prove "$$A$$ and $$B$$", we must give a proof of $$A$$ and a proof of $$B$$, so this statement is the type $$A\times B$$. To prove "if $$A$$ then $$B$$", we must build a machine that turns a proof of $$A$$ into a proof of $$B$$, so this statement is the type $$A\to B$$. This correspondence is called **propositions as types**.

The friends' claim works in the same way. It is a statement, and to prove it, they must build the machine. The Clerk only has to check the type of the machine to know whether the proof is correct, and he does not need to understand what they were thinking.

The Skeptic's objection shows only that one particular machine is wrong, and another machine might still be right. To prove that $$A$$ cannot possibly be true, we need a different kind of machine, of type $$A\to\bot$$. If there really were a proof of $$A$$, putting it into this machine would give an element of the empty type. The empty type has no elements, so $$A$$ cannot have a proof.

## Numbers inside types

Let us return to the claim. It asks for a row of blocks, and moreover for a row of exactly $$a+b$$ blocks. The number is part of the requirement.

Common programming languages such as Java and Python cannot say this. There, the type of a row of blocks is more or less "a row of blocks", and it is the same type whether the row has two blocks or two hundred (Figure 3, left). The number of blocks is a **value**, which is usually known only when the program runs. The types are written before that, so they cannot mention it. If such a language acted as the Clerk, a machine that lost a few blocks would be accepted as well.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/3.png" alt="Figure 3: Can a number be part of a type?" loading="lazy">
  <figcaption>Figure 3: Can a number be part of a type?</figcaption>
</figure>

Type theory removes this boundary, and values may appear directly in types. We write $$\mathsf{Row}(n)$$ for the type "a row of $$n$$ squares". Then $$\mathsf{Row}(2)$$ and $$\mathsf{Row}(3)$$ are two different types, and if $$\mathsf{Row}(2)$$ is required, a row of three blocks is sent back immediately (Figure 3, right). What stands in the parentheses does not have to be a particular number. It can be a variable, or an expression such as the $$\mathsf{Row}(a+b)$$ in the claim.

## The second half of a type waits for the first

A type that varies with a value, like $$\mathsf{Row}(n)$$, is called a **dependent type**. The part that takes some getting used to is that the second half of a type may be determined by the value filled in for the first half.

In fact, this happens all the time in daily life. When we fill in a date, we fill in the month first and then the day. What we may write for the day depends on the month. If the month is $$2$$, the day must be from $$1$$ to $$28$$ (ignoring leap years). If the month is $$4$$, it may be from $$1$$ to $$30$$. Until the month has been filled in, the type of the "day" field is not settled. It is waiting for the earlier value (Figure 4, top).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/4.png" alt="Figure 4: Waiting for an earlier value" loading="lazy">
  <figcaption>Figure 4: Waiting for an earlier value</figcaption>
</figure>

To write this down, we only need to give the earlier value a name, so that the later part can refer to it. The type of a date can be written as

$$(m:\mathsf{Month})\times\mathsf{Day}(m).$$

We read this from left to right: first hand over a month, and call it $$m$$, then hand over an element of $$\mathsf{Day}(m)$$. Once $$2$$ has been handed over, the remaining type becomes $$\mathsf{Day}(2)$$. So $$(2,14)$$ is accepted, and $$(2,30)$$ is sent back.

The input of a machine can be given a name too. For example, $$(n:\mathbb N)\to\mathsf{Row}(n)$$ means: take in a natural number, call it $$n$$, and send out a row of $$n$$ blocks. If the input is $$2$$, the type of the output is $$\mathsf{Row}(2)$$. If the input is $$3$$, the type of the output is $$\mathsf{Row}(3)$$ (Figure 4, bottom).

Now the whole claim can be written as a type:

$$\begin{aligned}&(a:\mathbb N)\to(b:\mathbb N)\\&\quad\to\mathsf{Row}(a)\to\mathsf{Row}(b)\\&\quad\to\mathsf{Row}(a+b).\end{aligned}$$

If we first put in $$a=3$$ and then $$b=2$$, the type that remains is

$$\mathsf{Row}(3)\to\mathsf{Row}(2)\to\mathsf{Row}(3+2).$$

Each time a value is settled, the types after it become more specific. The Clerk checks in the same way, from left to right. Whenever he receives a value, he substitutes it into the rest and then checks the next thing.

## The Clerk's reason

Now we can see why Ben's machine was not accepted. The real clerk, Agda, puts it like this:

```
error: b != a of type ℕ
Row (b + a)  matches the expected type  Row (a + b)
```

What Ben's machine makes has type $$\mathsf{Row}(b+a)$$, and the claim requires $$\mathsf{Row}(a+b)$$. The Skeptic says that these are different types, so the Clerk has to check them by the rules. First, he looks at the names on both sides, and since both are $$\mathsf{Row}$$, he can continue. Then he computes the numbers in the parentheses and sees whether the results are the same. Common programming languages have no values in types, so this second part never arises there, and it is exactly where Ben's problem lies.

The Clerk computes very mechanically. To him, a natural number is like a string of beads. $$0$$ has no beads at all, and adding a bead at the front gives the next number. If we write $${\textcolor{orange}{\bullet}} n$$ for the number after $$n$$, then

$$1={\textcolor{orange}{\bullet}} 0,\qquad 2={\textcolor{orange}{\bullet}}{\textcolor{orange}{\bullet}} 0,\qquad 3={\textcolor{orange}{\bullet}}{\textcolor{orange}{\bullet}}{\textcolor{orange}{\bullet}} 0.$$

To add two numbers, he looks only at the first one. He takes its beads to the outside one at a time, and when they are all out, what is left is the second number. To compute $$2+3$$, he takes out two beads, $$3$$ is left, and together that makes five beads (Figure 5, left). But if the first number is a variable $$b$$, the situation is different. A variable is like a bag that has not been opened. It may contain no beads or a great many, but the Clerk cannot see inside, and his computation stops at the very first step (Figure 5, right).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/5.png" alt="Figure 5: How the Clerk computes" loading="lazy">
  <figcaption>Figure 5: How the Clerk computes</figcaption>
</figure>

So if Row 1 has $$3$$ blocks and Row 2 has $$2$$, both $$2+3$$ and $$3+2$$ compute to five beads, and Ben's machine is accepted. But the $$a$$ and $$b$$ in the claim are variables. $$b+a$$ stops at the bag $$b$$, and $$a+b$$ stops at the bag $$a$$. The Clerk cannot compute any further, so all he can do is compare how the two sides are written, and they are written differently (Figure 6). The Skeptic's objection therefore holds. The Clerk has not decided that the two sides are unequal. He is only saying that, by the rules, he cannot see that they are equal.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/6.png" alt="Figure 6: Three steps in checking a type" loading="lazy">
  <figcaption>Figure 6: Three steps in checking a type</figcaption>
</figure>

Ada's machine, on the other hand, was not accepted out of kindness. It places the blocks one at a time, starting from the first block of Row 1, and each block it places corresponds to taking one bead out of $$a$$. This matches the steps by which the Clerk computes $$a+b$$, so he can follow it all the way through.

## Equality is also a type

If the Clerk cannot see it, one of the friends has to prove it. According to propositions as types, the statement "$$x$$ is equal to $$y$$" must be a type too. We write it as

$$x=y.$$

Both sides of the equals sign are values, so this is again a dependent type, and different values give different types. For example, $$2=2$$ is a type that should have an element, and $$2=3$$ is a type that should not. An element of an equality type is a proof of the equality.

How do we get a proof of an equality? The rules offer only one way, which says that everything is equal to itself. For every $$x$$ there is a ready-made proof

$$\mathsf{refl}:x=x.$$

The name is short for reflexivity.

Ben immediately hands in $$\mathsf{refl}$$ as a proof of $$b+a=a+b$$, and the Skeptic finds the gap again. $$\mathsf{refl}$$ can be used only when the two sides are the same thing, and to check that, the Clerk uses the same method as before. He computes and then compares, and he still gets stuck at the two bags. If the equality were $$2+3=3+2$$, he would compute both sides to five beads, and $$\mathsf{refl}$$ would be accepted.

So there are two different kinds of equality here. One is what the Clerk can see for himself, called **judgmental equality**, which needs no proof. The other is what has to be proved, called **propositional equality**, which is the type $$x=y$$. The equality of $$b+a$$ and $$a+b$$ is not of the first kind, so Ben has to find a proof of the second kind.

## Every equality comes with a transporter

Before looking for a proof, Ben asks a question. Suppose he does find a proof of $$b+a=a+b$$. What good will it do? The row of blocks in his hands still has type $$\mathsf{Row}(b+a)$$.

Ada reminds him of another rule in the book: **every proof of an equality can be used to run a transporter.** To use it, first prepare a type with a blank in it, such as $$\mathsf{Row}(\underline{\quad})$$. We write such a type as $$P(\underline{\quad})$$. Then put in a proof of $$x=y$$. The transporter turns an element of $$P(x)$$ into an element of $$P(y)$$, and so its type is

$$(x=y)\to P(x)\to P(y).$$

In other words, it replaces the $$x$$ in the blank by $$y$$ (Figure 7).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/7.png" alt="Figure 7: The transporter" loading="lazy">
  <figcaption>Figure 7: The transporter</figcaption>
</figure>

Why can this machine be trusted? Let us look inside it. A machine that handles natural numbers has to consider two cases, because natural numbers are made in two ways. A proof of an equality is made in only one way, by $$\mathsf{refl}$$, so there is only one case to consider. When $$\mathsf{refl}$$ is put in, $$x$$ and $$y$$ are the same thing, so $$P(x)$$ and $$P(y)$$ are the same type. The machine has nothing to change, and simply sends out whatever came in. The rules guarantee that once the case of $$\mathsf{refl}$$ has been taken care of, the machine accepts any proof of $$x=y$$, even when we cannot see at once that $$x$$ and $$y$$ are the same.

So the transporter can be thought of as a replacing machine. Wherever we leave the blank, $$x$$ is replaced by $$y$$. Ben should leave the blank in $$\mathsf{Row}(\underline{\quad})$$. Once he has a proof of $$b+a=a+b$$, his blocks can be moved from $$\mathsf{Row}(b+a)$$ to $$\mathsf{Row}(a+b)$$.

The only thing missing is the proof that starts the transporter.

## Every slot, or just one

The $$a$$ and $$b$$ in the claim can be any numbers. So Ben does not need a proof of one particular equality, but a proof for every $$a$$ and every $$b$$. How do we write "for every" as a type?

In fact, we have already seen it. Dates and machines are two ways of using a dependent type, and they correspond to "there exists" and "for every" in logic. Think of $$\mathsf{Row}(0),\mathsf{Row}(1),\mathsf{Row}(2)$$ as three numbered slots, and draw all the elements of each. There are $$1$$, $$2$$ and $$4$$ of them (Figure 8).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/8.png" alt="Figure 8: Two ways of combining" loading="lazy">
  <figcaption>Figure 8: Two ways of combining</figcaption>
</figure>

**In the first way, we hand over an element for every slot.** This is the machine $$(n:\mathbb N)\to\mathsf{Row}(n)$$ from before. For every number $$n$$, it can send out an element of $$\mathsf{Row}(n)$$. A choice is made in each of the three slots, so there are $$1\times2\times4=8$$ possibilities in all. For this reason it is called a **dependent product**, and written $$\prod_n\mathsf{Row}(n)$$.

**In the second way, we choose any one slot and hand over an element of it.** This has the same form as a date. First we hand over the number $$n$$, and then an element of $$\mathsf{Row}(n)$$, for example $$(2,\ \textcolor{red}{\blacksquare}\textcolor{blue}{\blacksquare})$$. The three slots offer $$1+2+4=7$$ choices in all, so this is called a **dependent sum**, and written $$\sum_n\mathsf{Row}(n)$$.

If the slots hold a statement $$P(n)$$ about $$n$$ instead of blocks, the first way requires a proof in every slot, which says "for every $$n$$, $$P(n)$$ is true". The second way requires us to point to some $$n$$ and give the proof in that slot, which says "there exists an $$n$$ such that $$P(n)$$ is true". With these two, types are enough to express ordinary mathematical statements.

## Reversing and joining

Before he starts on the proof, Ben prepares two small tools. One reverses an equality, and the other joins two equalities. Their types are

$$\begin{aligned}&\text{reversing:}\\&\quad(x=y)\to(y=x)\\&\text{joining:}\\&\quad(x=y)\to(y=z)\to(x=z)\end{aligned}$$

We normally take both for granted, but the Clerk's rules contain only $$\mathsf{refl}$$ and the transporter, so these have to do the work.

The method is to leave the blank inside an equality. An equality is also a type, so it can be given to the transporter like any other. To reverse, leave the blank on the left of the equals sign, as in $$\underline{\quad}=x$$, and run the transporter with $$x=y$$. It turns $$x=x$$ into $$y=x$$, and $$x=x$$ can be proved by $$\mathsf{refl}$$. Joining uses the same machine. The blank is now on the right of the equals sign, and the equality $$x=y$$ that we already have is moved to $$x=z$$ (Figure 9).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/9.png" alt="Figure 9: Reversing and joining" loading="lazy">
  <figcaption>Figure 9: Reversing and joining</figcaption>
</figure>

## Ben's proof

With these tools, Ben can begin. What he needs is a machine that sends out a proof of $$b+a=a+b$$ for every $$a$$ and $$b$$, and its type is

$$(a:\mathbb N)\to(b:\mathbb N)\to(b+a=a+b).$$

The difficulty is that $$b$$ is an unopened bag. Ben cannot open it, but he knows that there are only two possibilities for what is inside: either it is $$0$$, or there is a bead at the front. So he has two things to do. First, he prepares a proof for the case where $$b$$ is $$0$$. Second, he builds a machine that takes in a proof about $$b$$ and sends out a proof about $${\textcolor{orange}{\bullet}} b$$. Starting from $$0$$ and using this machine again and again, with one more bead each time, he can reach any number at all (Figure 10). This is the **mathematical induction** that we learn at school.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/10.png" alt="Figure 10: Induction" loading="lazy">
  <figcaption>Figure 10: Induction</figcaption>
</figure>

The first thing is fairly easy, and the real difficulty lies in the second. Suppose we already have $$b+a=a+b$$. In a proof by induction this is called the **induction hypothesis**. Now there is one more bead in front of the bag $$b$$, and we have to prove $${\textcolor{orange}{\bullet}} b+a=a+{\textcolor{orange}{\bullet}} b$$. The bead on the left is right at the front, so the Clerk takes it to the outside himself, which gives $${\textcolor{orange}{\bullet}}(b+a)$$. Next, run the transporter with the induction hypothesis to replace the $$b+a$$ in the parentheses by $$a+b$$, which gives $${\textcolor{orange}{\bullet}}(a+b)$$. Finally, the bead has to be put back in front of $$b$$ (Figure 11).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/11.png" alt="Figure 11: One more bead each time" loading="lazy">
  <figcaption>Figure 11: One more bead each time</figcaption>
</figure>

The Clerk cannot do this last step himself. The bag $$a$$ is in the way, and he does not know how to move a bead past a bag that has not been opened. So this step needs a small result of its own, called Lemma 2 in the figure. It can also be proved by induction, this time on $$a$$, and again it uses only reversing, joining and transporting. The complete proof is in the appendix, and nothing later depends on its details.

Ben hands in the whole proof. The Skeptic questions every step, the Clerk checks every step, and neither of them finds a gap. There is now a proof of $$b+a=a+b$$ for every $$a$$ and $$b$$. Ben uses it to run the transporter, and moves his row of blocks from $$\mathsf{Row}(b+a)$$ to $$\mathsf{Row}(a+b)$$. This time his machine is accepted.

Ben and the Skeptic were both right. $$a+b$$ and $$b+a$$ really are equal, but the equality needs a proof, and the proof has to be used to move the blocks. In everyday work we replace $$b+a$$ by $$a+b$$ without a thought, and all of these steps are skipped. The Clerk recognizes only the rules, so they have to be written out.

## Cora's triangles

Now it is Cora's turn. She hands in a very well made joining machine. Unfortunately, she did not read the claim carefully either, and her machine joins triangles (Figure 12, top).

The Skeptic points out that the claim is about squares, so this machine does not even have the right shape. To be more precise, let us write $$\mathsf{Row}_\square(n)$$ for the type of a row of squares and $$\mathsf{Row}_\triangle(n)$$ for the type of a row of triangles. The earlier $$\mathsf{Row}(n)$$ means the first of these. The Clerk checks as usual, finds $$\square$$ on one side and $$\triangle$$ on the other, sees that the names are different, and has to agree with the Skeptic.

Cora is not troubled by this. Squares and triangles each come in red and blue, she says, and apart from the name there is no difference between them. Why should they not count as the same? To make her point, she builds two small machines on the spot. One has the type $$\square\to\triangle$$ and turns a square into a triangle of the same color, and the other has the type $$\triangle\to\square$$ and turns a triangle back into a square. Whatever is put in, converting it there and back gives what we started with (Figure 12, bottom). In mathematics, such a pair of **conversion functions** is called an **equivalence**, and is written $$\square\simeq\triangle$$. We will call Cora's pair $$e$$. "You see," says Cora, "these two types can be converted into each other at any time. Why bother to tell them apart?"

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/12.png" alt="Figure 12: Cora's joining machine and her conversion functions" loading="lazy">
  <figcaption>Figure 12: Cora's joining machine and her conversion functions</figcaption>
</figure>

The Clerk searches through all his rules, but none of them says that types which can be converted into each other are equal.

Cora does have a safe alternative. She can use the conversion functions to rebuild her machine: first turn every incoming square into a triangle, then join them, and then turn every triangle back into a square. This follows the rules completely, but it is tedious, and every new machine would have to be rebuilt in the same way. Cora remembers the transporter that Ben used. Types can themselves be regarded as elements, so $$\triangle=\square$$ is an equality type too. If only she had a proof of it, she could leave blanks in the places that give the shape,

$$\begin{aligned}&\mathsf{Row}_{\underline{\quad}}(a)\to\mathsf{Row}_{\underline{\quad}}(b)\\&\quad\to\mathsf{Row}_{\underline{\quad}}(a+b),\end{aligned}$$

and move the entire joining machine at once.

Moving things along an equivalence is **manual**, and moving them along an equality is **automatic** (Figure 13). The transporter does not need to know what surrounds the blank. It just replaces $$\triangle$$ by $$\square$$. The conversion functions can handle only single blocks. As soon as blocks are placed inside a more complex structure, someone has to take the structure apart layer by layer, convert the blocks, and put it back together.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/13.png" alt="Figure 13: Moving automatically and moving by hand" loading="lazy">
  <figcaption>Figure 13: Moving automatically and moving by hand</figcaption>
</figure>

So Cora makes a proposal. Since the transporter is so useful, they could add a new rule: **whenever there is a pair of conversion functions $$e$$ between two types, it can be used to make a proof that the two types are equal, written $$\mathsf{ua}(e)$$.** For squares and triangles, $$\mathsf{ua}$$ is a machine of type $$(\square\simeq\triangle)\to(\square=\triangle)$$, and if Cora puts in her own pair, she gets

$$\mathsf{ua}(e):\square=\triangle.$$

She adds that moving something with $$\mathsf{ua}(e)$$ should give a result equal to converting it directly with $$e$$, and that this should also be written into the rule. This rule is called the **univalence axiom**, and $$\mathsf{ua}$$ is its abbreviation. From now on, there is a second way of making a proof of an equality, besides $$\mathsf{refl}$$.

## A very useful rule

Cora's proposal is not just a way out of her own mistake. Mathematicians who use proof assistants have run into the same trouble.

A mathematical concept often has several equivalent definitions. When mathematicians write proofs on paper, they use whichever is most convenient, and may change to another halfway through without saying so, because everyone knows that there is no real difference. The problem appears when the proof has to be checked by a computer. Different definitions are different types, and a theorem proved about one type cannot be applied directly to the other.

The most common example is the natural numbers. The standard library of the proof assistant Rocq has two kinds. One is like the beads above and counts one at a time. The other is binary, where five beads are written as $$101$$. The first kind has only two cases, which makes it convenient for proofs by induction. The second kind is much shorter to write, which makes it convenient for calculating with large numbers. On paper both are the natural numbers and nobody distinguishes them, but in Rocq, a theorem about the first cannot be applied directly to the second. Even the equality $$b+a=a+b$$ that Ben worked so hard to prove is only about natural numbers written with beads. The rules of addition are completely different in binary, so Ben must either prove it again, or rebuild it by means of conversion functions.

For this reason, many people would like formal mathematics to have a rule like Cora's. With it, a pair of conversion functions gives a proof that two types are equal, and the transporter can then carry theorems and proofs across together. Mathematicians could use whichever definition is convenient, as they do on paper.

The Clerk goes strictly by the book. He can neither add a rule for them nor say whether a rule is a good one. But if both sides are willing to try it, he can check things by the new rule, and to the friends' surprise, the Skeptic agrees at once.

## Blocks that change color

Following the new rule, Cora uses her conversion functions $$e$$ to make $$\mathsf{ua}(e)$$, reverses it, and moves her joining machine from triangles to squares. The Clerk checks it and accepts it. The friends are about to celebrate when the Skeptic says that he would like to try the rule as well.

He builds another pair of conversion functions, $$e'$$. It turns a red square into a blue triangle and a blue square into a red triangle. On the way back it does the same, turning red into blue and blue into red. Converting there and back again gives what we started with, so it satisfies the new rule completely, and it also gives a proof $$\mathsf{ua}(e'):\square=\triangle$$.

Then he asks everyone to imagine moving a row of squares twice, working out the result by the new rule. On the way there, use Cora's $$\mathsf{ua}(e)$$, and red squares become red triangles. On the way back, use his own $$\mathsf{ua}(e')$$ in reverse, and red triangles become blue squares (Figure 14). The result of each step can be proved by the rules, and the Clerk has no objection. But what comes back is still a row of squares, and yet all of its colors have changed.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/14.png" alt="Figure 14: There and back, and the colors have changed" loading="lazy">
  <figcaption>Figure 14: There and back, and the colors have changed</figcaption>
</figure>

This is a little embarrassing. After some discussion, Ada answers that it does not really matter. We use types to prove statements. For a statement, all we care about is whether it is true, that is, whether there is evidence for it. Which piece of evidence we have is not important. The Skeptic's proof may be odd, but what it proves is only that "square is equal to square", and that was true all along.

The Skeptic disagrees. Types can be used to write programs, he says, and not only statements. From the point of view of a program, one machine receives a red block and sends out a red one, while another receives a red block and sends out a blue one. These are clearly two different programs, and they do different things. How can the difference not matter?

There is something to be said for both views, but Ben, who has been listening, suddenly becomes worried, because he has thought of a more serious problem.

If the Skeptic's two moves are joined end to end, the result is a proof of $$\square=\square$$. But everything is equal to itself, so $$\square=\square$$ already has a ready-made proof, $$\mathsf{refl}$$, and moving things along it changes nothing. Now there is another proof, which turns red into blue. **How can the same equality have two different proofs? Isn't $$\mathsf{refl}$$ the only way to make a proof of an equality?**

Suppose the rules could prove that $$\mathsf{refl}$$ is the only proof of $$x=x$$. Then these two proofs would have to be the same, the results of moving things along them would have to be the same, and red would be equal to blue. From red being equal to blue, we can make an element of $$\bot$$, and once there is an element of $$\bot$$, every statement can be proved and the whole theory collapses. Has Cora's rule already caused a disaster?

## Path induction

To know whether Ben is right to worry, we have to look at what the rules actually say.

The type $$P(\underline{\quad})$$ used by the transporter has only one blank, which is filled by the endpoint of the equality. But there is a more complete version of the rule, in which a type $$C(\underline{\quad},\underline{\quad})$$ has two blanks, one for the endpoint $$y$$ and one for the proof $$p$$ of the equality. This lets us talk about the proofs themselves:

> Fix some $$x$$.
>
> **To prove**: $$C(y,p)$$ is true for every $$y$$ and every $$p:x=y$$.
>
> **It is enough to prove**: $$C(x,\mathsf{refl})$$ is true.

There is one condition. Whichever $$y$$ and whichever $$p$$ are put into the blanks, the result must be a meaningful type. This rule is called **path induction**. If $$A$$ is the type to which $$x$$ and $$y$$ belong, the whole rule can be written as the type of a machine:

$$\begin{aligned}&C(x,\mathsf{refl})\\&\quad\to(y:A)\to(p:x=y)\\&\quad\to C(y,p).\end{aligned}$$

It is very similar to mathematical induction. For natural numbers, we prove only the case of $$0$$ and the case of adding a bead, and induction gives all the other numbers. For equalities, we prove only the case of $$\mathsf{refl}$$, and all the other $$C(y,p)$$ follow.

Let us look first at an example where it works. Ben's reversing tool turns a proof $$p$$ of $$x=y$$ into a proof of $$y=x$$, which we write as $$p^{-1}$$. If we reverse it again, we should be back at the original $$p$$, that is, $$(p^{-1})^{-1}=p$$. This is proved in three steps:

1. **Leave blanks.** Replace every occurrence of $$p$$ by a blank, which gives $$(\underline{\quad}^{-1})^{-1}=\underline{\quad}$$.
2. **Check that it is always meaningful.** $$p$$ goes from $$x$$ to $$y$$. Reversed once, it goes from $$y$$ to $$x$$. Reversed again, it goes from $$x$$ to $$y$$. So whatever the endpoint $$y$$ is, both sides of the equals sign are proofs of $$x=y$$. They have the same type and can be compared.
3. **Put in $$\mathsf{refl}$$.** $$\mathsf{refl}$$ stays in one place, so however many times it is reversed it is still $$\mathsf{refl}$$, and the Clerk can see for himself that the two sides are the same.

That completes the proof. We checked only $$\mathsf{refl}$$, but the conclusion holds for every proof of every equality, and Cora's $$\mathsf{ua}(e)$$ is no exception.

## Ben's attempt

Seeing this, Ben is even more convinced of his idea. If it is enough to check $$\mathsf{refl}$$, then surely "every proof of $$x=x$$ is $$\mathsf{refl}$$" must be easy to prove. He writes it down as the type $$(p:x=x)\to(p=\mathsf{refl})$$, and he follows the same three steps.

In step one, he leaves a blank and gets $$\underline{\quad}=\mathsf{refl}$$. In step three, he puts in $$\mathsf{refl}$$ and gets $$\mathsf{refl}=\mathsf{refl}$$, which the Clerk will naturally accept. Ben thinks that he has finished, but the Skeptic points out that he has skipped step two.

The rule requires the result of filling the blanks to be meaningful whatever the endpoint is. Ben has in mind an equality that goes from $$x$$ back to $$x$$, but in order to use path induction, the endpoint must be an arbitrary $$y$$. Then what goes into the blank is a proof of $$x=y$$, while the $$\mathsf{refl}$$ on the right of the equals sign is still a proof of $$x=x$$ (Figure 15). The Clerk checks these two types in his usual way. The names are the same and the starting points are the same. When he comes to the endpoints, one is $$x$$ and the other is the variable $$y$$. They are written differently, so he stops:

```
error: x != y of type A
when checking that the expression refl has type x ≡ y
```

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/15.png" alt="Figure 15: Filling in the blanks twice" loading="lazy">
  <figcaption>Figure 15: Filling in the blanks twice</figcaption>
</figure>

We have seen this before. At the beginning, when Ben's joining machine was not accepted, the Clerk reported `b != a`. Now he reports `x != y`. The reason is exactly the same: two types had to be compared, and the comparison stopped at a variable.

Ben remembers how he solved it then. $$\mathsf{Row}(b+a)$$ and $$\mathsf{Row}(a+b)$$ did not match, and a transporter could move the blocks across. Now $$x=x$$ and $$x=y$$ do not match, and he happens to have a proof $$p$$ of $$x=y$$. Why not use it to run the transporter, and move $$\mathsf{refl}$$ from $$x=x$$ to $$x=y$$?

This is indeed accepted, and the two sides now have the same type. But what has $$\mathsf{refl}$$ become after being moved? This is really the joining from before, which connects $$x=x$$ with $$x=y$$. First stay at $$x$$, then go along $$p$$ to $$y$$, and the whole thing is just $$p$$ itself. So what Ben has worked so hard to prove is only $$p=p$$.

If $$\mathsf{refl}$$ stays where it is, the types on the two sides do not match. If it is moved across, it becomes $$p$$. Either way, path induction never gives Ben the conclusion that he wants.

Ben is not satisfied. All of his trouble comes from a single condition, that the endpoint must be an arbitrary $$y$$. But he cares only about equalities from $$x$$ back to $$x$$. If the rule allowed the endpoint to be fixed at $$x$$, then after putting in $$\mathsf{refl}$$, the statement $$\mathsf{refl}=\mathsf{refl}$$ is clearly true, and the proof would have been finished long ago. Why, he asks, can the rule not be changed in this way?

## Which end can move

The Skeptic suggests that Ben first think about why the original rule needs to check only $$\mathsf{refl}$$. Ben thinks for a long time without getting anywhere. In the end, he finds a rubber band and starts playing with it on the table.

He imagines a proof of $$x=y$$ as this band, with one end at $$x$$ and the other at $$y$$. Then $$\mathsf{refl}$$ is a band whose two ends coincide, shrunk to a point. Path induction fixes $$x$$, which is like pinning one end of the band. The endpoint is an arbitrary $$y$$, which is like leaving the other end unpinned and free to move. Wherever the band stretches to, if the free end slides back along the band, it always shrinks to the pin and becomes $$\mathsf{refl}$$ (Figure 16, middle). Every band can be shrunk in this way, and that is why checking $$\mathsf{refl}$$ is enough. Ben realizes that the condition he thought was unnecessary is exactly the reason why the rule works.

The starting point can be released as well. If both ends are free, the band still shrinks to a point (Figure 16, left). This is another form of path induction: to prove something for every $$x$$, every $$y$$ and every $$p:x=y$$, it is enough to prove it for the $$\mathsf{refl}$$ of every $$x$$. The two forms are equivalent, and either one can be derived from the other.

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/16.png" alt="Figure 16: Which end of the band can move" loading="lazy">
  <figcaption>Figure 16: Which end of the band can move</figcaption>
</figure>

Ben now tries his own version. He fixes the endpoint at $$x$$ too, so that neither end can move, but still checks only $$\mathsf{refl}$$, hoping to conclude something about every proof of $$x=x$$. But when both ends are pinned, no end of the band is left to slide. If the band goes around some obstacle in the middle, it can never be pulled back. The proof that the Skeptic found is exactly like this. It starts at $$\square$$, goes to $$\triangle$$ along $$\mathsf{ua}(e)$$, and returns to $$\square$$ along $$\mathsf{ua}(e')$$. The way there and the way back are different, and together they enclose a loop (Figure 16, right).

So "it is enough to check $$\mathsf{refl}$$" does not mean "there is only $$\mathsf{refl}$$". The first says that when the endpoint is free to move, every proof can be shrunk to $$\mathsf{refl}$$. What happens when the endpoint cannot move, the rule does not say.

## The gap in the rules

So Ben's version cannot be derived from the original rule. On the other hand, the original rules do not say that it is wrong either. Whether $$\mathsf{refl}$$ is the only proof of $$x=x$$ is something that the rules can neither prove nor disprove. They leave a gap here.

Classical geometry once had a gap like this. Through a point outside a given line, how many lines can be drawn parallel to it? The other axioms cannot answer the question, so a separate rule has to be made. If the rule says that there is exactly one, the result is the geometry that we learn at school. If it says that there is more than one, the result is a different geometry. Neither contains a contradiction, but they reach different conclusions. For example, the angles of a triangle always add up to $$180^\circ$$ in the first, and always to less than $$180^\circ$$ in the second.

Type theory is similar. The gap can be filled in two different ways, and each has its consequences.

**The first choice is to adopt Ben's version.** Then all proofs of the same equality are the same, and equality is only a matter of "yes" or "no". This is simpler to use, and it fits Ada's view that we care only whether there is evidence, not which evidence it is. The proof assistant Lean uses a convention of this kind. The consequence is that Cora's rule can no longer be used. Equivalent types remain different types, and have to be converted by hand.

**The second choice is to adopt Cora's rule.** Then equivalent types are equal types, and theorems and proofs can be moved automatically. The consequence is that we have to accept different proofs of the same equality, and must keep track of which one we are using, because moving things along different proofs may give different results, as we saw with the colors of the blocks.

Neither choice leads to a contradiction by itself, but they cannot both be made, or else red really would be equal to blue. The disaster that Ben feared came from an assumption of his own, namely that the first choice was part of the rules from the beginning.

His proof about $$a+b$$ is not affected by either choice. For natural numbers, the original rules are enough to show that there is only one proof of each equality.

## The machine that stopped

Now that the danger has passed, Cora is pleased. She takes two red squares and a blue square and puts them into the joining machine that she moved across, so that everyone can see it work. She presses the switch, and nothing happens.

The Skeptic asks her to look inside the transporter. There is only one case written there: if $$\mathsf{refl}$$ is put in, send everything out unchanged. That used to be enough, because when there are no variables, a proof of an equality always computes to $$\mathsf{refl}$$ in the end. But what has been put in now is $$\mathsf{ua}(e)$$. It is not $$\mathsf{refl}$$, and the rules do not say how to compute when it appears, so the transporter has no choice but to stop (Figure 17).

<figure>
  <img src="{{ site.baseurl }}/images/posts/type-theory-1/17.png" alt="Figure 17: The transporter that stopped" loading="lazy">
  <figcaption>Figure 17: The transporter that stopped</figcaption>
</figure>

Cora objects that the rule clearly states that moving with $$\mathsf{ua}(e)$$ gives a result equal to converting with $$e$$. That is true, but the rule speaks of propositional equality, not judgmental equality. We can use it to **prove** that a red square, after being moved, is equal to a red triangle, but the Clerk cannot **compute** this result himself. For someone who cares only whether statements are true, this makes no difference, since a proof is still a proof. For someone who writes programs, a program that passes all the checks but cannot produce a result has a serious defect.

Could we add another case to the transporter, so that when it meets $$\mathsf{ua}(e)$$, it converts with $$e$$? If the entire type is just a blank, and what is being moved is a single block, this does work. But the blank may be surrounded by any structure at all. It may be in a row of blocks, in a machine, or in another equality, and in each of these, $$e$$ has to be used in a different place. Besides, $$\mathsf{ua}(e)$$ can be reversed, and it can be joined to other proofs, and all of these cases would have to be handled too.

It seems that patching the old transporter is not enough. Perhaps the whole machine has to be redesigned, and perhaps we even have to think again about what a proof of an equality ought to be.

The discussion began with whether $$a+b$$ is equal to $$b+a$$, and it has ended in front of this machine. Cora's rule lets us treat equivalent things as equal, as mathematicians do, and it does not lead to a contradiction. The only thing missing is a way to make $$\mathsf{ua}(e)$$ compute. Later, people really did find a way, and the machine started running again. That is the next story.

## Appendix: the proof that addition is commutative

Here is Ben's complete proof. When the Clerk adds, he uses the following two rules, both of which look only at the front of the first number:

- If it is $$0$$, return the second number, so $$0+b=b$$.
- If it is a bead, take the bead to the outside and go on computing the rest, so $${\textcolor{orange}{\bullet}} n+b={\textcolor{orange}{\bullet}}(n+b)$$.

Ben uses induction on $$b$$, so he has two things to do.

**First, $$b$$ is $$0$$.** What has to be proved is $$0+a=a+0$$. The Clerk can compute the left side to $$a$$ himself, but the right side stops at the bag $$a$$. So a small result is missing:

$$a+0=a.\qquad\text{(Lemma 1)}$$

Reversing Lemma 1 gives $$a=a+0$$, and the first part is done.

**Second, from $$b$$ to $${\textcolor{orange}{\bullet}} b$$.** What this machine receives is a proof about $$b$$, namely

$$\begin{gathered}b+a=a+b.\\\text{(induction hypothesis)}\end{gathered}$$

What it has to send out is a proof about $${\textcolor{orange}{\bullet}} b$$, namely $${\textcolor{orange}{\bullet}} b+a=a+{\textcolor{orange}{\bullet}} b$$. The equality that comes in is called the induction hypothesis because, while building the machine, we may assume that it has been proved, and use it. We start from the left side and go step by step to the right side (see Figure 11).

To begin with, the bead is at the front of the first number, so the Clerk can take it to the outside himself, giving $${\textcolor{orange}{\bullet}}(b+a)$$.

Next, the $$b+a$$ in the parentheses has to be replaced by $$a+b$$. This is exactly what the induction hypothesis says, so if we use it to run the transporter, a $$b+a$$ in the blank can be replaced by $$a+b$$. We leave the blank in $${\textcolor{orange}{\bullet}}(b+a)={\textcolor{orange}{\bullet}}\underline{\quad}$$, and the transporter does the following:

$$\begin{aligned}&{\textcolor{orange}{\bullet}}(b+a)={\textcolor{orange}{\bullet}}(b+a)\\&\quad\longrightarrow\;{\textcolor{orange}{\bullet}}(b+a)={\textcolor{orange}{\bullet}}(a+b).\end{aligned}$$

The equality after the arrow is the one we need, and the equality before it has two identical sides, so it can be proved by $$\mathsf{refl}$$. Putting $$\mathsf{refl}$$ into the transporter completes this step.

Compared with the induction hypothesis, the new equality has one more bead on each side. So in the same way, a bead can be added to both sides of any equality.

Finally, the bead outside has to be put back in front of the second number, to give $$a+{\textcolor{orange}{\bullet}} b$$. The Clerk will not do this, because the bag $$a$$ is in the way. So a second small result is missing:

$$a+{\textcolor{orange}{\bullet}} b={\textcolor{orange}{\bullet}}(a+b).\qquad\text{(Lemma 2)}$$

Reversing Lemma 2 gives $${\textcolor{orange}{\bullet}}(a+b)=a+{\textcolor{orange}{\bullet}} b$$. Joining this to $${\textcolor{orange}{\bullet}}(b+a)={\textcolor{orange}{\bullet}}(a+b)$$ from before gives

$$\begin{aligned}{\textcolor{orange}{\bullet}} b+a&={\textcolor{orange}{\bullet}}(b+a)\\&={\textcolor{orange}{\bullet}}(a+b)\\&=a+{\textcolor{orange}{\bullet}} b,\end{aligned}$$

and the second part is done. In the whole proof, a bead has only been moved from one side of a bag to the other, and moving a bead past an unopened bag is exactly what the Clerk does not know how to do.

The two lemmas are also proved by induction, this time on $$a$$.

Take Lemma 1, $$a+0=a$$. When $$a$$ is $$0$$, the Clerk computes $$0+0$$ to $$0$$ directly, and $$\mathsf{refl}$$ is enough. From $$a$$ to $${\textcolor{orange}{\bullet}} a$$, the induction hypothesis is $$a+0=a$$, and what has to be proved is $${\textcolor{orange}{\bullet}} a+0={\textcolor{orange}{\bullet}} a$$. The bead on the left is at the front, so the Clerk takes it to the outside, giving $${\textcolor{orange}{\bullet}}(a+0)$$. So adding a bead to both sides of the induction hypothesis gives $${\textcolor{orange}{\bullet}}(a+0)={\textcolor{orange}{\bullet}} a$$, as needed.

Now take Lemma 2, $$a+{\textcolor{orange}{\bullet}} b={\textcolor{orange}{\bullet}}(a+b)$$. When $$a$$ is $$0$$, the Clerk computes both sides to $${\textcolor{orange}{\bullet}} b$$, and $$\mathsf{refl}$$ is enough. From $$a$$ to $${\textcolor{orange}{\bullet}} a$$, the induction hypothesis is $$a+{\textcolor{orange}{\bullet}} b={\textcolor{orange}{\bullet}}(a+b)$$, and what has to be proved is $${\textcolor{orange}{\bullet}} a+{\textcolor{orange}{\bullet}} b={\textcolor{orange}{\bullet}}({\textcolor{orange}{\bullet}} a+b)$$. The Clerk takes the bead in front of $$a$$ to the outside on both sides. The left becomes $${\textcolor{orange}{\bullet}}(a+{\textcolor{orange}{\bullet}} b)$$ and the right becomes $${\textcolor{orange}{\bullet}}{\textcolor{orange}{\bullet}}(a+b)$$, which is exactly the induction hypothesis with a bead added to both sides.

## Notes

- The rules of addition in this article are judgmental equalities, while types such as $$x=y$$ are propositional equalities. For simplicity, both are written with the same equals sign.
- The bead for the next number is a notation used only in this article. In Agda, $${\textcolor{orange}{\bullet}} n$$ is written `suc n`. A bead applies only to the number or parenthesis immediately after it, so $$a+{\textcolor{orange}{\bullet}} b$$ means $$a$$ plus $${\textcolor{orange}{\bullet}} b$$.
- The real Clerk can compute somewhat more than the article says. For example, he can compare functions and unfold definitions. But it is still true that he stops when he meets a variable.
- Some common languages do allow certain values in types, such as template parameters in C++ and const generics in Rust, but these values usually have to be known at compile time. Type theory has no such restriction. Variables and arbitrary expressions can appear in types, and a type can even talk about whether they are equal.
- The transporter is usually called transport. Its blank can be filled only by the endpoint, not by the proof itself, so it cannot be used directly to answer questions about a proof $$p$$. Full path induction is also called the J rule. The version with both ends free is due to Martin-Löf, and the version with one end fixed is due to Christine Paulin-Mohring. The rule with both ends fixed is called the K rule, and is due to Thomas Streicher.
- The difficulty in going from both ends free to one end fixed is that the conclusion $$C$$ concerns only equalities that start from one fixed $$x$$, and may be meaningless for any other starting point. The solution is to treat $$C$$ itself as an input, and prove something more general: for all $$x$$, $$y$$ and $$p:x=y$$, whatever $$C$$ is, if $$C(x,\mathsf{refl})$$ is true then $$C(y,p)$$ is true. This is meaningful for every starting point, so the rule with both ends free can be used, and only the case where $$p$$ is $$\mathsf{refl}$$ has to be proved. In that case it says "if $$C(x,\mathsf{refl})$$ is true then $$C(x,\mathsf{refl})$$ is true", which is obvious. Finally, put the original $$C$$ back in. Since this speaks of "any $$C$$", it needs the universe mentioned below.
- Asking whether any two proofs $$p$$ and $$q$$ of $$x=y$$ are the same leads to the same question. First use path induction on $$q$$, which is possible because $$p$$ and $$q$$ share an endpoint. Then $$y$$ becomes $$x$$, $$q$$ becomes $$\mathsf{refl}$$, the type of $$p$$ becomes $$x=x$$, and what remains to be proved is $$p=\mathsf{refl}$$.
- Ben's intuition is not entirely wrong. If the endpoint and the proof are put together and compared as a pair, then for any $$y$$ and $$p:x=y$$, path induction does prove $$(y,p)=(x,\mathsf{refl})$$, because both sides are elements of the dependent sum $$\sum_y(x=y)$$ and have the same type. This says that every band starting from $$x$$ can be shrunk to $$\mathsf{refl}$$, as long as the endpoint is allowed to move along with it.
- $$\square=\triangle$$ asks whether two types are equal, so types themselves have to be elements of something. They belong to a larger type called a **universe**.
- To say that moving along an equivalence is manual means that there is no uniform method that works for all types. For common structures such as a row of blocks or a machine, the conversion follows a pattern, and programs can be written to do it.
- "Converting there and back always gives what we started with" is, strictly speaking, called an isomorphism. The formal definition of an equivalence has one more condition, but for the examples here there is no difference. The univalence axiom was proposed by Vladimir Voevodsky. Its formal statement is in terms of equivalences, and it also includes the other direction: every proof that two types are equal can be obtained in this way from some equivalence.
- That the original rules cannot decide whether $$\mathsf{refl}$$ is the only proof of $$x=x$$ was shown by Martin Hofmann and Thomas Streicher in the 1990s. They also showed that for relatively simple types, such as squares, triangles and natural numbers, Cora's rule does not contradict the original rules. The general case was proved later by Voevodsky.
- $$\mathsf{Row}_\square(n)$$ and $$\mathsf{Row}_\triangle(n)$$ are the same kind of type with blocks of different shapes, so the shape can be left as a blank too.
- The machines and proofs in this article have been checked in Agda. This includes deriving the two forms of path induction from each other, the fact that reversing twice is accepted while Ben's attempt is not, the rejection of Ben's machine, and the Skeptic's change of colors. If Cora's rule is added to Agda directly as an axiom, the result of moving something can be proved but not computed, just as the article says. The cubical version of Agda supplies the missing computation rules, and the Skeptic's example of changing colors was computed with it.

## References

- Cyril Cohen, Enzo Crance, Assia Mahboubi, *Trocq: Proof Transfer for Free, With or Without Univalence*, 2024: <https://arxiv.org/abs/2310.14022>
- Per Martin-Löf, *Intuitionistic Type Theory*, Bibliopolis, 1984
- Martin Hofmann, Thomas Streicher, *The Groupoid Interpretation of Type Theory*, 1998
- Egbert Rijke, *Introduction to Homotopy Type Theory*, 2022. The first part is an introduction to MLTT: <https://arxiv.org/abs/2212.11082>
