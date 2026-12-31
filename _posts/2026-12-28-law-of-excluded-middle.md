---
layout: post
title: "The Law of Excluded Middle"
subtitle: "What happens when a proof that uses it is run as a program?"
description: "A dialogue about a law of logic that most mathematicians use without thinking about it. It shows why proofs with this law cannot be run as ordinary programs, and what a programming language needs so that they can."
date: 2026-12-28 09:00:00 -0800
tags: [mathematics]
featured: true
---
The last train has left without them, and Ada, Ben, Cleo, the Skeptic and the Clerk are sitting in the waiting room of the station and talking about where they could spend the night. There is a hotel nearby, and the Clerk has a leaflet of it in his bag. It has infinitely many rooms, with the numbers $$0, 1, 2$$ and so on, and there is a telephone in every room. If you call a room that is occupied, the guest answers. If you call a room that is free, a recorded voice tells you that you can have it (Figure 1). The reception does not know which rooms are free, and recommends that you try it yourself.

<figure>
  <img src="{{ site.baseurl }}/images/posts/lem/1.png" alt="Figure 1: The hotel. Nobody knows about a room before it has been called" loading="lazy">
  <figcaption>Figure 1: The hotel. Nobody knows about a room before it has been called</figcaption>
</figure>

Ben remembers that in such a hotel there is always a place, because even if it is full, every guest can move to the next room, and then room $$0$$ is free. But the Clerk finds a sentence in the leaflet which says that guests are not moved after ten o'clock. So they need a room that is free already, and Cleo offers to call one room after another. The Skeptic asks her what she is going to do if the hotel is full. Then a guest will answer every time, and after each call there will still be infinitely many rooms that she has not called, and she will never know whether she should go on or give up.

Ben thinks about it for a while, and then he says that a single call is enough, if they only call the right room. He claims the following:

> There is a room with this property: if this room is occupied, then the whole hotel is full.

If they call this room and it is free, they have a room, and if a guest answers, they know that no other room is free either. Everybody looks at him, because nobody can imagine what kind of room this should be. How can one guest know anything about all the others? But Ben has a proof, and it is quite short (Figure 2). Either there is a free room in the hotel, or there is none. If there is a free room, then we choose this one. It is not occupied, and so nobody can ever say that it is occupied although the hotel is not full. If there is no free room, then the hotel is full anyway, and we can choose any room we like, for example room $$0$$.

<figure>
  <img src="{{ site.baseurl }}/images/posts/lem/2.png" alt="Figure 2: Ben's proof. In both cases there is a room with the property" loading="lazy">
  <figcaption>Figure 2: Ben's proof. In both cases there is a room with the property</figcaption>
</figure>

The Skeptic goes through the proof twice, and he has to admit that there is no mistake in it. So he takes the telephone, holds it out to Ben, and asks him which number he should call. Ben does not know the number. He has only proved that there is such a room, and this is something else. The Skeptic puts the telephone back on the table, and he writes into his notebook:

> Ben's proof does not know which room it is talking about.

<!--more-->

## Can a program find the room?

Cleo does not want to give up so quickly. A single call would really help them, and if Ben's proof cannot tell them the number, then perhaps she can write a program that finds it. Her first idea is that the program calls room $$0$$, room $$1$$, room $$2$$ and so on, and as soon as a room is free, it gives back the number of this room. If there is a free room, this works. But the Skeptic asks her which number she gets if the hotel is full, since Ben has promised that there is a room in this case too. In this case the program calls one room after another, and it never gives back anything.

Then the program has to stop at some point, says Cleo, and she sets a limit. After a million rooms without any success, it gives up and gives back $$0$$. The Skeptic needs only a moment for this one. He asks her to think of a hotel in which all the rooms are occupied, except for the room that comes right after the last one that she has called. In this hotel, her program gives back $$0$$, room $$0$$ is occupied, and the hotel is not full. And if she takes a larger limit, he will take a larger number too.

Cleo wonders whether there is some other way that she has not thought of. But the Skeptic can assure her that there is none, and he describes a hotel that he has invented for her (Figure 3). He takes any program, and whether a room is free depends on this program. Room $$0$$ is free if the program stops at step $$0$$, room $$1$$ is free if it stops at step $$1$$, and so on. For every single room it is easy to find out whether it is free. But if Cleo could find Ben's room in this hotel, she would only have to call it once. If it is free, the program stops, and if it is occupied, the hotel is full, and the program never stops. So she could find out about every program whether it will stop, and Alan Turing proved in 1936 that nobody can write a program that does this.

<figure>
  <img src="{{ site.baseurl }}/images/posts/lem/3.png" alt="Figure 3: The hotel of the Skeptic. A room is free if the program stops at this step" loading="lazy">
  <figcaption>Figure 3: The hotel of the Skeptic. A room is free if the program stops at this step</figcaption>
</figure>

Now Cleo is convinced that no program will ever give them the number. She even finds it strange that Ben can prove something like this at all, and she wants to know at which place in his proof he has done what a program cannot do. The proof has two steps. The first one says that there is a free room or that there is none, and the second one chooses a room in each of the two cases. The second step is harmless, because if somebody told her whether there is a free room, and which one it is, then she could do the rest herself. So it must be the first one:

> Either there is a free room, or there is none.

Ben cannot see anything special in this sentence. One of the two is the case, whether anybody has called the rooms or not. In his logic, every statement is either true or not true, and there is nothing in between. This is called the **law of excluded middle**, and his sentence is only an example of it. A logic with this law is called **classical logic**, and most mathematicians use it without thinking about it. Cleo uses **intuitionistic logic**, and there the law is not among the rules. For her, a proof is something that you can run like a program, and so whoever says "or" has to say which of the two is the case.

In order to show what she means, she writes Ben's sentence as a **type**, which says what a program receives and what it gives back. An arrow $$A\to B$$ stands for a program that receives a proof of $$A$$ and gives back a proof of $$B$$. A proof of $$\mathsf{Free}(n)$$ is a proof that room $$n$$ is free, and a proof of $$\exists n.\,\mathsf{Free}(n)$$ consists of a number $$n$$ and a proof that this room is free. She calls this type $$S$$. Finally, $$\bot$$ is a contradiction, for which there is no proof. That there is no free room means that a free room would lead to a contradiction, and this is $$S\to\bot$$. With a plus sign for "or", Ben's sentence becomes

$$S+(S\to\bot),\qquad\text{where } S=\exists n.\,\mathsf{Free}(n).$$

A program for this type would have to give back one of the two sides, and it would have to know which one. The Skeptic is pleased to hear this. Then the law of excluded middle is simply a sentence that cannot be run, he says, and everything that is proved with it is empty.

## Who can answer the question?

Cleo is not sure about this. She has a proof in which everything can be run except for one sentence, and she would like to know what this sentence would have to do if it were a program. So she makes a plan for the night, in which Ben's proof is used as a program (Figure 4). The friends ask the Clerk where they will spend the night. The Clerk asks Ben's program which room he should call, and Ben's program asks whether there is a free room. If it gets the number of a free room as an answer, it gives this number back to the Clerk, and if the answer is that there is none, it gives back $$0$$. The Clerk calls this one room and no other. If it is free, he books it, and if it is occupied, he tells the friends that the hotel is full.

<figure>
  <img src="{{ site.baseurl }}/images/posts/lem/4.png" alt="Figure 4: The plan for the night. One place is still empty" loading="lazy">
  <figcaption>Figure 4: The plan for the night. One place is still empty</figcaption>
</figure>

The Clerk agrees to carry out the plan, together with Ben's program, which is so short that Cleo can write it at once. But he does not want to keep in his head at which step he is. Whenever he has to wait for an answer, he writes on a slip of paper what he is going to do with it, and he leaves a blank for the answer. He puts this slip on top of the older ones. When the answer comes, he fills in the blank on the top slip, does what it says, and throws it away, and the result goes into the blank on the next slip (Figure 5).

<figure>
  <img src="{{ site.baseurl }}/images/posts/lem/5.png" alt="Figure 5: The slips in front of the Clerk while Ben's program is waiting for an answer. The oldest one is at the bottom" loading="lazy">
  <figcaption>Figure 5: The slips in front of the Clerk while Ben's program is waiting for an answer. The oldest one is at the bottom</figcaption>
</figure>

One place in the plan is still empty, because somebody has to answer the question of Ben's program. This is the place where Ben has used the law of excluded middle. The law promises that there is always one of the two answers, but it does not say who is going to give it.

Ada asks what exactly this person would have to say. If there is a free room, he has to say its number, because Ben's program needs it. If there is none, Ben thinks that the word "none" is enough, because then his program gives back $$0$$ and does not need to know anything else. But the Skeptic wants to know what happens if room $$0$$ is occupied, and he finds a free room later. Then Ben's claim is false for room $$0$$, and he would like to complain about it. Ben replies that this would not be the fault of his program, which has only relied on the answer that there is no free room. So the Skeptic would have to complain to the person who has given this answer.

Then the answer "none" has to come with a complaint form, says Cleo, and this is what $$S\to\bot$$ on her paper stands for. It is something that receives a free room, and nobody expects that it will ever be used. Ben's program can pass it on together with room $$0$$. The form says "If you find a free room after all, write its number here and bring it back." As long as nobody finds a free room, nobody needs the form. What will happen if somebody hands it in is not written anywhere yet.

Now Cleo can write down the type of Ben's program as well. It receives the answer to its question, and it gives back a number $$n$$ together with a proof of what Ben has claimed about this room:

$$\begin{aligned}&\big(S+(S\to\bot)\big)\\&\qquad\to\;\exists n.\,\big((\mathsf{Free}(n)\to\bot)\to(S\to\bot)\big)\end{aligned}$$

The part after $$\exists n$$ says that if room $$n$$ is occupied, then the whole hotel is full. For room $$0$$, the form is all that is needed to prove it.

The Skeptic knows somebody who would be the right man for this job. He once stayed in a hotel where the porter answered every question with "No". When you asked him whether there was a free table, he said that there was none, and when you asked him whether there was a later train, he said that there was none either. He would go very well with Ben's proof, because neither of them knows anything, and neither of them is embarrassed about it.

Cleo asks him what the porter did when somebody complained. This he does not know, because he has never seen it. But Ada has been looking at the complaint form, and she notices that nobody can hand it in without writing the number of a free room on it. What the form receives is a proof of $$S$$, and a proof of $$S$$ is exactly what the porter would need for the other answer. If he had known the number when he was asked, he could have said that there is a free room, and which one it is (Figure 6).

<figure>
  <img src="{{ site.baseurl }}/images/posts/lem/6.png" alt="Figure 6: A complaint about one answer contains everything that is needed for the other one" loading="lazy">
  <figcaption>Figure 6: A complaint about one answer contains everything that is needed for the other one</figcaption>
</figure>

But the complaint only comes after he has given his answer, says Ben, and then it would be too late to give another one. Cleo does not think that it would be too late, because in a computer it is quite usual to go back to an earlier point. She only has to know what still had to be done at that point, and this is exactly what the Clerk writes on his slips. When the porter is asked, the three slips from Figure 5 are in front of the Clerk, and all the blanks are still empty. This **pile** contains everything that still has to be done, and nothing else is needed in order to go on from this point.

If the porter had a copy of the pile from the moment when he was asked, he could put it in the place of the present pile, and then everything would go on as if he had just been asked. So Cleo writes instructions for a porter, and she decides to play the porter herself (Figure 7).

1. When you are asked whether there is something, ask the Clerk for a copy of his pile, and keep it.
2. Answer "There is none", and hand out a complaint form.
3. If somebody brings back the form and has found one, throw away the pile that the Clerk has now, and give him your copy. Then answer "There is one, and here it is."

<figure>
  <img src="{{ site.baseurl }}/images/posts/lem/7.png" alt="Figure 7: What the porter does with the pile" loading="lazy">
  <figcaption>Figure 7: What the porter does with the pile</figcaption>
</figure>

Ben asks whether this is supposed to be the law of excluded middle. It is a program that does what the law promises, says Cleo. Whenever somebody asks whether there is something or not, it has an answer, and since the instructions do not mention any hotel, this works for every other question too. The hotel was only the example $$A=S$$, and with $$\forall A$$ for "for every statement $$A$$", the type of the program is

$$\mathsf{porter}:\;\forall A.\;A+(A\to\bot).$$

The Skeptic finds that it is the program of a liar who hopes that nobody will notice it.

## What happens during the night?

With Cleo as the porter, every place in the plan is filled now. So the Clerk begins, and he writes down in his record everything that is said. He asks Ben's program for a room, and Ben's program asks the porter whether there is a free room. Cleo makes a copy of the pile, answers that there is none, and puts the form on the table. So Ben's program gives back room $$0$$. The Clerk calls it, and a sleepy voice says that it is occupied. So the hotel is full, and he tells the friends that they will spend the night in the waiting room.

It is exactly as the Skeptic has expected. The porter has said "none" because she always says "none", and now they are sitting here because of a sentence that nobody has checked. Ben answers that his proof only speaks about the right room, and that they do not know yet whether room $$0$$ is the wrong one. Then he lies down on a bench, and Ada and Cleo look for a bench too.

But the Skeptic cannot sleep. He is sure that Cleo's answer is wrong, and he wants to prove it to her. So he takes the telephone and calls room $$1$$, and then room $$2$$, and then room $$3$$, and he makes a lot of people unhappy. When he calls room $$17$$, it is almost midnight, and a recorded voice tells him that he can have it. He wakes up Cleo, writes the number $$17$$ on the form, and holds it in front of her eyes.

Cleo reads the form and thanks him. She takes the copy of the pile out of her pocket and puts it in front of the Clerk, and then she says that there is a free room, and that it is room $$17$$. The Skeptic protests that she has said the opposite before. The Clerk looks at his pile, and all the blanks are empty. So the question has only just been asked, and this is the first answer. He fills it in, and this time Ben's program gives back room $$17$$. The Clerk calls it, hears that it is free, and books it, and then he tells the friends that they will spend the night there (Figure 8).

<figure>
  <img src="{{ site.baseurl }}/images/posts/lem/8.png" alt="Figure 8: The Clerk's record of the night" loading="lazy">
  <figcaption>Figure 8: The Clerk's record of the night</figcaption>
</figure>

On the way to the hotel, the Skeptic wants to know whether anybody is going to admit that the porter was wrong. Cleo admits it at once. But she asks him to try it again, because now there is a new answer. If he wants to refute that room $$17$$ is the right one, he needs to show that it is occupied, and the recorded voice has already told them twice that it is free. So the porter can be refuted only once, and after this she has given the right answer, and she will never have to change it again.

"And what if I had not found any free room?" asks the Skeptic. "Then we would still be in the waiting room," says Ben, "and room $$0$$ would still be our answer." Perhaps there would be a free room somewhere, but as long as nobody knows about it, nobody can tell them that their answer is wrong, and nobody can sleep in this room either. The Skeptic remarks that this is not the same as being right.

Ada agrees with him. The Skeptic has shown them that no program can find Ben's room, she says, and now a program has given them two numbers. But Cleo wanted a number that is certainly right, so that a single call tells them whether the hotel is full, and this is what Turing has excluded. The porter only gives an answer that nobody has refuted yet, and that may still be changed.

Ben is not quite happy about this. For him, the law of excluded middle says something about the hotel, namely that one of the two is the case, whether anybody calls or not. He still thinks so. But a program that does what the law promises does not have to know which of the two is the case. It only needs another answer for anybody who can show that the first one was wrong.

## Why does the porter need a copy?

There is a slow elevator in the hotel, and Cleo uses the time to think about her program. As a programmer she does not like to copy things, because in a long proof the pile can be very high, and so she wants to know whether the porter really needs his copy. She looks up in the record what has happened to the slips. When the answer was "none", the Clerk filled in the three blanks and threw the slips away. When the answer was $$17$$, he needed the same three slips again, with empty blanks, and he got them from her copy (Figure 9).

<figure>
  <img src="{{ site.baseurl }}/images/posts/lem/9.png" alt="Figure 9: The same slips are filled in twice, once for each answer" loading="lazy">
  <figcaption>Figure 9: The same slips are filled in twice, once for each answer</figcaption>
</figure>

So the copy has to stay, because every slip can be filled in only once, and the porter has given two answers. Ada asks whether Cleo has used anything else in her plan that does not belong to intuitionistic logic. Cleo goes through the plan once more. The Clerk and Ben's program only do things that she has always allowed. The porter is the only one who does something new, and the only new thing is that he copies the pile. So this is the whole difference between her logic and Ben's, which they have discussed so many times. In classical logic, it is allowed to make a copy of what still has to be done.

Now Cleo also remembers where she has seen this kind of copy before. The programming language Scheme has a command for it, which is called **call/cc**, and programmers use it in order to jump out of a long calculation, or to return to an earlier point of it. She has always thought that it is only a trick for programmers. But Ada has read that it has a meaning in logic too, which was discovered by Timothy Griffin in 1990. If the pile is waiting for a proof of $$A$$, then its copy is something that receives a proof of $$A$$. It never comes back to the place where it has been used, and so it may promise to prove anything, and its type is $$A\to B$$ for any $$B$$. The command gives this copy to a program, and what the program gives back is a proof of $$A$$, for which the pile is waiting. This means that the type of call/cc is

$$\big((A\to B)\to A\big)\to A,$$

and this is a statement that cannot be proved in intuitionistic logic. Without this command, programs are proofs in intuitionistic logic. If call/cc is added, they become proofs in classical logic, and the law of excluded middle is one of the programs that can be written with it. So Ben can keep his law, and Cleo can run it.

The elevator stops, and they find room $$17$$. The Skeptic has been looking at the page in his notebook. The sentence that Ben's proof does not know which room it is talking about is still correct, he says, and he does not see any reason to cross it out. The proof did not know it, and the porter did not know it either. Nobody contradicts him. But somebody must have found the room, says Ada, because they are standing in it.

The Skeptic explains that he did not want to find a room, and that he only wanted to show Cleo that she was wrong. The Clerk has written into his record that room $$17$$ was found by the Skeptic, and he asks him to sign it.

## Appendix: the machine

The Clerk and his pile are an abstract machine, and the pile is what programmers call a **stack**. Here we use a very small machine of this kind, which is due to Jean-Louis Krivine. Its programs are written in the lambda calculus, in which $$\lambda x.\,t$$ is the function that receives $$x$$ and gives back $$t$$. In this machine, all slips have the same form $$\underline{\hspace{2em}}\;u$$, which means that a function is going to be filled in, and that it will receive the input $$u$$. So it is enough to write down $$u$$.

The state of the machine consists of a program $$t$$ and a pile $$\pi$$, and we write it as $$\langle t \mid \pi\rangle$$. We write $$u\cdot\pi$$ for the pile that has $$u$$ on the top and $$\pi$$ below it. The machine has four rules.

$$\begin{aligned}
\langle t\,u \mid \pi\rangle &\;\to\; \langle t \mid u\cdot\pi\rangle\\
\langle \lambda x.\,t \mid u\cdot\pi\rangle &\;\to\; \langle t[x:=u] \mid \pi\rangle\\
\langle \mathsf{copy} \mid t\cdot\pi\rangle &\;\to\; \langle t \mid k_\pi\cdot\pi\rangle\\
\langle k_\pi \mid t\cdot\pi'\rangle &\;\to\; \langle t \mid \pi\rangle
\end{aligned}$$

The first two rules are the lambda calculus. An input is put on the pile, and a function takes its input from the top of the pile. In the third rule, $$\mathsf{copy}$$ is the command that is called call/cc in Scheme. The pile $$\pi$$ appears twice on the right side, once inside $$k_\pi$$ as a copy, and once as the pile that is still in use. In the last rule, the present pile $$\pi'$$ is thrown away, and the copy $$\pi$$ takes its place.

Let $$P$$ be any statement. In intuitionistic logic, a proof of $$P+(P\to\bot)$$ is either $$\mathsf{yes}\,a$$, where $$a$$ is a proof of $$P$$, or $$\mathsf{no}\,f$$, where $$f$$ is a function that receives a proof of $$P$$ and leads to a contradiction. This $$f$$ is the form for complaints. The porter is the program

$$\mathsf{porter} \;=\; \mathsf{copy}\,\big(\lambda k.\ \mathsf{no}\,(\lambda a.\ k\,(\mathsf{yes}\,a))\big)$$

When it is asked, it runs as follows.

$$\begin{aligned}
\langle \mathsf{porter} \mid \pi\rangle
&\;\to\; \langle \mathsf{copy} \mid (\lambda k.\,\ldots)\cdot\pi\rangle\\
&\;\to\; \langle \lambda k.\,\ldots \mid k_\pi\cdot\pi\rangle\\
&\;\to\; \langle \mathsf{no}\,(\lambda a.\ k_\pi\,(\mathsf{yes}\,a)) \mid \pi\rangle
\end{aligned}$$

So the first answer is "no". If the form is used later with a proof $$a$$, there is some other pile $$\pi'$$ at this time.

$$\begin{aligned}
\langle \lambda a.\ k_\pi\,(\mathsf{yes}\,a) \mid a\cdot\pi'\rangle
&\;\to\; \langle k_\pi\,(\mathsf{yes}\,a) \mid \pi'\rangle\\
&\;\to\; \langle k_\pi \mid \mathsf{yes}\,a\cdot\pi'\rangle\\
&\;\to\; \langle \mathsf{yes}\,a \mid \pi\rangle
\end{aligned}$$

Now the answer is "yes", and the pile is the old one.

The copy $$k_\pi$$ has the type $$A\to B$$, and $$\mathsf{copy}$$ has the type $$((A\to B)\to A)\to A$$, as Ada has explained in the elevator. This statement is called **Peirce's law**, named after Charles Sanders Peirce. If it is added to intuitionistic logic, the result is classical logic.

## Notes

- **The drinker paradox.** Ben's claim is usually told about a bar. In every bar in which there is at least one person, there is a person with this property: if this person is drinking, then everybody is drinking. The logician Raymond Smullyan made it popular in 1978 under the name "drinking principle".
- **No cause.** In Ben's claim, the guest in the chosen room does not have any influence on the other guests. The claim only says that it never happens that this room is occupied and some other room is free.
- **Which results can be trusted.** Ben's claim speaks about infinitely many rooms, and so nobody can check by a calculation whether the number is right. It is different if a proof in classical logic shows that there is a number with a property that can be checked for every single number. Then the program that belongs to the proof always finds a number that really has this property.
- **All programs must stop.** In a language in which programs may run forever, a program that never stops could be used as a proof of everything. So the discovery of Griffin is about languages with types, in which such programs cannot be written.
- **More than logic.** Classical mathematics also uses the axiom of choice, for example, and call/cc alone does not give a program for it. In type theories in which a statement may speak about the result of a proof, such as Lean, call/cc cannot simply be added either, because the result might be changed later. There, the law of excluded middle is accepted without a program.

## References

- Raymond Smullyan, *What Is the Name of This Book?*, 1978
- Timothy G. Griffin, *A Formulae-as-Types Notion of Control*, 1990
- Hugo Herbelin, *On the Degeneracy of Σ-Types in Presence of Computational Classical Logic*, 2005
- Jean-Louis Krivine, *A Call-by-Name Lambda-Calculus Machine*, 2007
- Jean-Louis Krivine, *Realizability in Classical Logic*, 2009
