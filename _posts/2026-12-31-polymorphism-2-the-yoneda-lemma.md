---
layout: post
title: "Polymorphism, Part 2: The Yoneda Lemma"
subtitle: "Can a secret be kept if every question about it is answered?"
description: "Why a thing is completely known once we know everything that can be done with it. This is one way to read the Yoneda lemma, and parametricity explains why it is true."
date: 2026-12-31 13:00:00 -0800
tags: [types]
featured: true
series: polymorphism
part: 2
short_title: "The Yoneda Lemma"
---
Today is the town's cake competition, and there are five cakes on a long table in the town hall, each with a number on a card. Ada, Ben and the Skeptic are the jury, and they are not allowed to know who has made which cake. Only the Clerk has the list with the names, and he keeps it in the inside pocket of his jacket.

But there are a few things that the jury has to know about the bakers. Professionals are judged separately, and so are children under twelve, and nobody may judge a cake made by a relative. Last year, the Clerk answered the jury's questions himself, until he was asked about the third cake and began his answer with "She". This year, he does not want to say anything at all, so he has asked Cleo to build a box that contains the list and answers the questions for him.

<!--more-->

## The box

Cleo has to decide what the box takes in and what it gives back. The jury will ask questions like "Is the baker a professional?" or "How old is the baker?". She thinks of a question as a function that has an answer for every person in the town. If $$\mathsf{Baker}$$ is the type of these people, the two questions have the types

$$\begin{aligned}\mathsf{professional}&:\;\mathsf{Baker}\to\mathsf{YesNo},\\\mathsf{age}&:\;\mathsf{Baker}\to\mathbb N.\end{aligned}$$

When the box is given such a question, it looks up the baker of the first cake in the list and passes this person to the function, and then it does the same with the other four cakes. In this way, it gives back an answer for each cake (Figure 1). If the answers are numbers, for example, this is a function of type $$\mathsf{Cake}\to\mathbb N$$, where $$\mathsf{Cake}$$ is the type of the five cakes.

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-2/1.png" alt="Figure 1: The box receives a question about bakers and gives back an answer for each cake" loading="lazy">
  <figcaption>Figure 1: The box receives a question about bakers and gives back an answer for each cake</figcaption>
</figure>

What kind of answers there will be is up to the jury, and Cleo cannot know it in advance. The box therefore has to work for every type $$A$$ of answers, and its type is

$$\begin{aligned}\mathsf{box}:\;&\forall A.\;(\mathsf{Baker}\to A)\\&\to(\mathsf{Cake}\to A).\end{aligned}$$

In the town hall, the Clerk writes the type of each machine on its label, and he is careful with the sign $$\forall$$, which means "for every". He goes through all the parts of the box, and [none of them may use anything about $$A$$]({% post_url 2026-12-31-polymorphism-1-parametricity %}). Cleo's box only takes a baker from the list, puts this person into the question and passes on what comes out. It does not need to know what kind of thing this is, so the Clerk writes the label, closes the box and puts it on the table.

## Guessing

Ben asks whether the bakers are professionals, and the box says "yes" for the first cake and "no" for the others. Then he asks how old they are, and the answers are 35, 9, 67, 41 and 52. The second cake belongs with the children's cakes, and the jury could begin now.

But Ben is curious. There are only three nine-year-olds in the town, and Jonas is the only one of them with glasses. Ben asks whether the baker wears glasses, and for the second cake, the box says "yes". When he asks whether the baker is a relative of his, it says "yes" for the third cake, and he has only one aunt who is 67. He pushes the third plate a little to the side, because he may not judge it, and starts to think of a good question for the fourth cake.

"This will take you the whole afternoon," says Ada. She has a question that does not require her to know anything about the people in the town, and she asks the box: "Who is the baker?"

The Clerk objects that this is not a question about a baker, but the very thing that they are not allowed to know. Ada answers that it is a question like any other. It has an answer for every person in the town, namely the person himself. As a function, it is the one that changes nothing:

$$\mathsf{id}:\;\mathsf{Baker}\to\mathsf{Baker},\qquad \mathsf{id}(b)=b.$$

The answers are of type $$\mathsf{Baker}$$, and since the label says "for every $$A$$", this type is allowed too. The box goes through the list, gives each baker to the function $$\mathsf{id}$$, and passes on what comes out: Klara, Jonas, Martha, Emil and Otto (Figure 2).

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-2/2.png" alt="Figure 2: Ada's question. The answers are the list itself" loading="lazy">
  <figcaption>Figure 2: Ada's question. The answers are the list itself</figcaption>
</figure>

The Clerk puts his hand on his jacket. The list is still in his pocket, and everybody in the room knows what is on it.

## The question that nobody may ask

Now the jury has to be replaced, and before the new one comes in, the Clerk asks Cleo to change the box. It should answer everything as before and refuse only this one question.

Cleo opens the box and thinks about where the new part could go. The box would first have to recognize the question. But all it gets is a function $$k:\mathsf{Baker}\to A$$, and all it can do with it is give it a baker and see what comes out. This is a thing of type $$A$$, and since the box does not know what $$A$$ is, a name and a number are the same to it (Figure 3). It can pass such a thing on, but it cannot find out that this is the baker that it has just put in.

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-2/3.png" alt="Figure 3: What the box can see of a question. It puts in a baker, and it cannot look at the result" loading="lazy">
  <figcaption>Figure 3: What the box can see of a question. It puts in a baker, and it cannot look at the result</figcaption>
</figure>

"And even if it could, it would not help you," says Ada. She would ask for the name written backwards, or for the street and house number. The Clerk adds that it would be against the label anyway, because the label promises an answer to every question.

The Skeptic has another idea. The box does not have to refuse anything, he says, because it can simply give a wrong answer when somebody asks who the baker is. He takes the box into the next room, and when he comes back, there are two lists in it: one with the names mixed up, for this question, and the right one for all the others.

They try it out before the new jury comes. Ben asks how old the bakers are, and the numbers are the same as before. Ada asks who they are, and this time, the box says Emil, Otto, Klara, Jonas and Martha. The Clerk is relieved, but Ada takes a pencil and writes the age under each name. Otto is said to have made the second cake, and he is 52, but the box has just told Ben that the baker of the second cake is nine years old. Even somebody who has never seen the right list would notice that something is wrong.

The Clerk goes through the parts of the box again and finds one that checks whether the answers are people and then chooses one of the two lists (Figure 4). He crosses out the $$\forall$$ on the label, because a box that has to know what $$A$$ is cannot be a box for every $$A$$.

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-2/4.png" alt="Figure 4: The box of the Skeptic. One of its parts has to know what A is" loading="lazy">
  <figcaption>Figure 4: The box of the Skeptic. One of its parts has to know what A is</figcaption>
</figure>

## The list and the box

Ben wonders whether somebody could be more clever than the Skeptic. Perhaps there is a box that passes the Clerk's examination and still gives answers that do not fit together, for example because it contains several lists and switches between them in some way that nobody has thought of.

Ada does not believe it, and she begins with something simple. To find out which cakes were made by children, the jury can ask for the age and then compare each of the five numbers with twelve. Or it can ask directly whether the baker is under twelve. The result must be the same. In the first case, the numbers are replaced by "yes" and "no" after they have come out of the box, and in the second case, this has already been done as part of the question. The box cannot see any difference, because it does not know whether the things that it passes on are numbers or something else.

At the harvest fair, she wrote down a rule of this kind. If a function $$h:A\to B$$ replaces things of type $$A$$ by things of type $$B$$, a machine with a $$\forall$$ does not notice, and it makes no difference whether this happens before or after the machine. For the box, the rule says that

$$h(\mathsf{box}(k)(c))=\mathsf{box}(h\circ k)(c)$$

for every question $$k:\mathsf{Baker}\to A$$ and every cake $$c$$. Here, $$h\circ k$$ is the question in which $$k$$ is used first and then $$h$$, such as "How old is the baker, and is this less than twelve?".

Since this is true for all questions, Ada may put in her own. If $$k$$ is the question $$\mathsf{id}$$, then $$h$$ is used on the baker himself, and $$h\circ \mathsf{id}$$ is simply $$h$$. What remains is

$$h(\mathsf{box}(\mathsf{id})(c))=\mathsf{box}(h)(c).$$

On the right side, there is the box's answer to any question $$h$$. On the left side, there is the baker that the box names when it is asked "Who is it?", with $$h$$ used on this person. The two are always the same (Figure 5). This means that the box cannot have a second list. Whatever is inside, all its answers are taken from the one list that it gives to Ada.

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-2/5.png" alt="Figure 5: The age can be asked for directly, or it can be found from the names. In a box with a ∀, both ways lead to the same answers" loading="lazy">
  <figcaption>Figure 5: The age can be asked for directly, or it can be found from the names. In a box with a ∀, both ways lead to the same answers</figcaption>
</figure>

The Skeptic's box failed this test when Ada wrote the ages under the names. For a box with a $$\forall$$ on its label, she does not even have to try.

"Then the box is the list," says Cleo. Given a list, she can build the box, and given the box, she can ask Ada's question and write down the list. Nothing is lost on the way and nothing is added (Figure 6):

$$\begin{aligned}&(\mathsf{Cake}\to\mathsf{Baker})\\&\quad\cong\;\forall A.\;(\mathsf{Baker}\to A)\\&\quad\qquad\to(\mathsf{Cake}\to A).\end{aligned}$$

<figure>
  <img src="{{ site.baseurl }}/images/posts/polymorphism-2/6.png" alt="Figure 6: From the list to the box and back" loading="lazy">
  <figcaption>Figure 6: From the list to the box and back</figcaption>
</figure>

This is the **Yoneda lemma**, or at least one case of it. It does not matter whether somebody has a thing itself, or something that answers every question about it. In category theory, where the lemma comes from, the rule about $$h$$ has to be required of the box. Here, nobody has required it, because it follows from the type.

The Clerk asks what this means for his competition. "You wanted a box that answers every question about the list and does not give the list away," says Ada. "There is no such box."

## What the Clerk does

The Clerk considers a different label. If the box only accepts questions that are answered with "yes" or "no", nobody can ask for a name any more:

$$\begin{aligned}&(\mathsf{Baker}\to\mathsf{YesNo})\\&\quad\to(\mathsf{Cake}\to\mathsf{YesNo}).\end{aligned}$$

There is no $$\forall$$ in this type, and Ada's question does not fit. But Ben has another one. He would ask whether the baker's name comes before "M" in the alphabet, and with the next question, he would divide the rest in half again. There are 900 people in the town, so ten questions are enough for all five cakes. This is not much better than one.

In the end, the Clerk does not use the box at all. The rules of the competition only require three answers for each cake, and he writes them on a sheet of paper himself: whether the baker is a professional, whether he is under twelve, and whether he is related to somebody on the jury. The new jury gets the sheet and may not ask anything.

The Skeptic reads the first line. "A professional," he says. "How many bakeries do we have in this town?" There is only one.

## Closing

By the evening, the winners have been announced, and nothing is secret any more. The list is lying on the table between the empty plates, and next to it is the box, from which the Skeptic has removed his second list. A few children are asking it about the fourth cake, and it answers every question.

The Skeptic is watching them. He says that somebody could build such a box for him too, one that answers every question about him correctly, and Ada would tell him that it is the same as he is. "If there was something about me that no question could find," he says, "I would like to know how I would notice it."

Nobody replies. The Clerk carries the plates to the kitchen and turns off the lamps one by one, and in the dark, one of the children asks the box who has made the best cake.

## Appendix: other lists

The Clerk's list has five places, with a baker in each of them. We can also think of other forms with places in them, such as a single place, a row of ten, or a tree. If $$F$$ is such a form, we write $$F(A)$$ for the type of the forms in which every place is filled with a thing of type $$A$$. In the story, $$F(A)$$ is the type $$\mathsf{Cake}\to A$$ of the lists with five places.

Given a function $$h:A\to B$$, we can use it on every place of a form. The form itself stays as it is, and from something of type $$F(A)$$, we get something of type $$F(B)$$. In category theory, a form with this property is called a **functor**. The Yoneda lemma says that for every functor $$F$$ and every type $$X$$,

$$F(X)\;\cong\;\forall A.\;(X\to A)\to F(A).$$

The proof is the one from the story. To get from the right side to the left side, we ask the question $$\mathsf{id}:X\to X$$. To get from the left side to the right side, we use the question on every place of the form. The rule says that every box is one of these.

If the form has only one place, then $$F(A)$$ is $$A$$, and the box hides a single thing. If the form is a row of ten, then $$F(A)$$ is $$A^{10}$$, which has already appeared in the first part. There, the machine with the type $$\forall A.\,A^{10}\to A^{10}$$ was tested with ten slips of paper with the numbers from 1 to 10. A row of ten things is a function from these numbers to $$A$$, and the ten slips are the function that sends every number to itself. This was Ada's question, and it is the reason why a single test was enough. The answer is a row of ten numbers between 1 and 10, and there are $$10^{10}$$ such rows.

There is also another way to look at the box. It takes a question about bakers, such as "How old is he?", and turns it into a question about cakes: "How old is the person who has made this cake?". The lemma says that every way of translating questions like this, for all types of answers at once, comes from a function $$\mathsf{Cake}\to\mathsf{Baker}$$. In category theory, this is known as the Yoneda embedding.

## Notes

- **The name.** The lemma is named after Nobuo Yoneda. Saunders Mac Lane heard about it from him in a café at the Gare du Nord in Paris, in 1954 or 1955, and the conversation continued in Yoneda's train until it left. It was Mac Lane who gave the lemma its name.
- **What is required and what follows.** In category theory, the box is a natural transformation, and the equation with $$h$$ is its definition. That it follows from the type is a case of the theorem that John Reynolds proved in 1983. Philip Wadler gives many other examples.
- **Questions that have no answer.** We have assumed that every question is a function that always gives an answer. If a question can run forever or stop with an error, then the box can do a little more than the list, for example not answer at all.
- **Ten questions.** Each question can cut the number of people who are still possible in half, and $$2^{10}=1024$$ is more than 900. The box answers for all five cakes at the same time, but the best next question is not the same for each cake. This can be solved by choosing the questions in advance. The people get numbers, these are written with ten binary digits, and the first question is "Is the first digit a 1?", the second one "Is the second digit a 1?", and so on.
- **Data without names.** That a few harmless answers can be enough to find a person is a real problem when data are published without names. In 2000, Latanya Sweeney found that the postal code, the date of birth and the sex are probably enough to identify 87% of the people in the United States. A later study by Philippe Golle came to 63%.

## References

- Nobuo Yoneda, *On the Homology Theory of Modules*, 1954
- John C. Reynolds, *Types, Abstraction and Parametric Polymorphism*, 1983
- Philip Wadler, *Theorems for Free!*, 1989
- Saunders Mac Lane, *Categories for the Working Mathematician*, 2nd edition, 1998
- Saunders Mac Lane, *The Yoneda Lemma*, 1998
- Latanya Sweeney, *Simple Demographics Often Identify People Uniquely*, 2000
- Philippe Golle, *Revisiting the Uniqueness of Simple Demographics in the US Population*, 2006
