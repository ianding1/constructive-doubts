---
layout: post
title: "Proofs and Models"
subtitle: "How can you know that there is no proof?"
description: "A dialogue that shows how a model can tell us that a statement has no proof, and explains Gödel’s completeness theorem, which says that there is always such a model if there is no proof."
date: 2026-12-26 10:00:00 -0800
tags: [mathematics]
featured: true
---
On Friday evenings the friends play cards, but Ben has not come for three weeks. So this Friday they go to him, and they bring the cards with them. They find him at a desk that is full of paper, and in the middle of it there is an old book about geometry. He has bought it at a flea market, he says, and he noticed only at home that it is damaged. Of the page with the axioms, the lower half has been torn off, and only the first three of them are left:

1. For any two points, there is exactly one line on which both of them lie.
2. On every line there are at least two points.
3. The points do not all lie on the same line.

The first theorem in the book says that there are two lines that never meet, which means that they have no point in common. Its proof was on the back of the same page. But Ben does not think that he needs another copy. The theorem is so simple, he says, that the three axioms must be enough for it, and he only has to find the proof himself. He has filled two notebooks, and he still does not have it.

Cleo thinks that nobody should do this by hand. Her computer can go through all the proofs that are possible, first the short ones and then the longer ones. And in case Ben is wrong, it can search for a proof of the opposite at the same time. One of the two has to come sooner or later, she says, and they only have to wait.

The Skeptic is still standing at the door with his coat on. How do they know, he asks, that there is a proof at all?

<!--more-->

## Is there always a proof?

Cleo has to admit that she does not know. She has heard that there are sentences for which there is no proof, and no proof of the opposite either, but she has no idea how one can find out whether this is such a sentence. So they can only try.

She types the three axioms into the computer. It already knows the rules of logic, which say how a new sentence can be obtained from the sentences that are already there. The axioms together with these rules are called a **formal system**, and a **proof** is a list of sentences in which every sentence is an axiom or is obtained from earlier ones by a rule. The computer writes down all these lists, ordered by their length. If there is a proof, its turn will come at some time (Figure 1).

<figure>
  <img src="{{ site.baseurl }}/images/posts/proofs-and-models/1.png" alt="Figure 1: The computer goes through all the proofs, and it stops if one of the two sentences comes" loading="lazy">
  <figcaption>Figure 1: The computer goes through all the proofs, and it stops if one of the two sentences comes</figcaption>
</figure>

The printer begins to work, and one proof after another comes out of it, but they are proofs of other sentences. If there is no proof of Ben's sentence and no proof of the opposite, says the Skeptic, then it will go on like this, and they will never know whether they have to wait a little longer or forever.

## What is written on the cards?

Nobody wants to look at a printer for the whole evening, and so they put the cards on the table. There are seven of them, and on each of them there are three pictures (Figure 2). One of the players names two pictures, and whoever is the first to find the card with both of them wins the round.

<figure>
  <img src="{{ site.baseurl }}/images/posts/proofs-and-models/2.png" alt="Figure 2: The seven cards" loading="lazy">
  <figcaption>Figure 2: The seven cards</figcaption>
</figure>

Ben loses one round after another, because he is still thinking about his theorem. When it is his turn to name two pictures, he asks what happens if there is no card with both of them. There always is one, says Ada, whatever he names. And if there are two such cards, asks Ben. There is never more than one, says Cleo, because otherwise they would always quarrel about who has won.

Ben forgets to name the pictures. For any two pictures, there is exactly one card on which both of them are. He has read this sentence every day for three weeks, he says, only with other words. He takes the book and reads the other axioms aloud, and he says "picture" for "point" and "card" for "line". On every card there are at least two pictures. The pictures are not all on the same card. All three axioms are true for the game (Figure 3).

<figure>
  <img src="{{ site.baseurl }}/images/posts/proofs-and-models/3.png" alt="Figure 3: The axioms in the book, and how they can be read for the cards" loading="lazy">
  <figcaption>Figure 3: The axioms in the book, and how they can be read for the cards</figcaption>
</figure>

Ben is delighted. If the cards fulfill the axioms, he says, then he can look at them to see what the proof has to look like. There must be two cards that have no picture in common. He puts the first card next to the second one, and the sun is on both of them. He goes on in this way until he has compared every card with every other card, and these are 21 pairs. Any two of them have a picture in common.

So the sentence that he wants to prove is false for the cards. In the plane it is true, and there he can draw as many examples as he likes (Figure 4).

<figure>
  <img src="{{ site.baseurl }}/images/posts/proofs-and-models/4.png" alt="Figure 4: Ben's sentence is true for the plane, but it is false for the cards" loading="lazy">
  <figcaption>Figure 4: Ben's sentence is true for the plane, but it is false for the cards</figcaption>
</figure>

## What does this mean?

Ben says that it means nothing, because the axioms are about points and lines, and not about a game for children. The Skeptic asks him where the axioms say what a point is. Ben looks for it on the page, and there is nothing. So the axioms are true for the plane, and they are just as true for the cards, says the Skeptic. Which of the two is the computer going to believe?

It has to be right for both of them, says Ada. The three axioms are true for the cards, and the rules of logic make only true sentences out of true sentences. So everything that the computer prints, tonight or in a thousand years, is true for the cards too. If it printed a proof of Ben's sentence, there would have to be two cards without a common picture. But Ben has just compared all of them, and there are no such cards. So this proof will never come.

Now Cleo expects that the computer is going to print the opposite. But the same thought can be used once more, says Ben. The three axioms are also true for the plane, and so everything that is printed is true for the plane. If there were a proof of the opposite, any two lines in the plane would have to meet, and everybody can draw two lines that do not. So this proof will never come either (Figure 5).

<figure>
  <img src="{{ site.baseurl }}/images/posts/proofs-and-models/5.png" alt="Figure 5: Whichever of the two had a proof, it would have to be true where it is false" loading="lazy">
  <figcaption>Figure 5: Whichever of the two had a proof, it would have to be true where it is false</figcaption>
</figure>

There is only one possibility left. Ben's sentence has no proof, and the opposite has no proof. Cleo switches off the computer. She did not know how one can find this out, and now they have done it with seven cards and a drawing.

A thing for which all the axioms are true is called a **model** of the axioms. The cards are a model of the three axioms, if a point is a picture and a line is a card, and the plane is another one. A sentence that has a proof is true for every model. So if a sentence is true for one model and false for another one, there is no proof of it and no proof of the opposite, and it is called **undecidable** in this formal system.

Ben would still like to know whether his sentence is true. Ada tells him that this question has no answer as long as he does not say what he is speaking about. It is true for the plane, and it is false for the cards. But the theorem is in the book, says Ben, and so the book must have a proof of it. Then there was an axiom on the other half of the page that is false for the cards, says Ada. Without it, nobody can prove the theorem, not even in three hundred notebooks.

## What if there are no cards on the table?

This time they have been lucky, says the Skeptic. What would they have done if they had left the cards at home? The computer would still be running, and they would still be waiting. The next time there may be a sentence without a proof, and nobody will have a game in his pocket for which it is false. Perhaps there is no such model in the whole world, and then they will never find out that there is no proof.

Cleo thinks that they can make one themselves. If there is no proof of a sentence, she says, then they can write its opposite under the axioms, and this will not lead to a contradiction, because a contradiction would be a proof of the sentence. So they only have to know how to make a model for any axioms without a contradiction. She tries it with Ben's sentence. Under the three axioms, she writes the opposite, that any two lines have a point in common, and then she begins with names. The points do not all lie on the same line, and so she writes down $$P$$ and $$Q$$ for two points on a line, and $$R$$ for a point that is not on it. For any two points there has to be a line, and so she calls the lines $$PQ$$, $$PR$$ and $$QR$$.

Then she goes through all the questions that can be asked about these things, one after another. If the sentences on the paper give an answer, she writes it down. Is there a fourth point? The sentences on the paper leave this open, and so she may choose, and she writes down that there is none. In the end there are no open questions any more.

And what are these points, asks Ben. They are the names, says Cleo. She cuts three cards out of a printed page, and on each of them she writes two of the letters (Figure 6). The Skeptic turns the cards over in order to see whether there is something on the back.

<figure>
  <img src="{{ site.baseurl }}/images/posts/proofs-and-models/6.png" alt="Figure 6: A model that is made of nothing but names" loading="lazy">
  <figcaption>Figure 6: A model that is made of nothing but names</figcaption>
</figure>

He does not believe that three pieces of paper can be a model, and so they check the axioms one after another. A point is a letter now, and a line is a card.

1. For any two letters, there has to be exactly one card on which both of them are. There are only three pairs. $$P$$ and $$Q$$ are together on the first card, $$P$$ and $$R$$ on the second one, and $$Q$$ and $$R$$ on the third one, and no pair is on two cards.
2. On every card there have to be at least two letters, and there are exactly two.
3. The letters must not all be on the same card. There are three letters, and no card has more than two.

So the three cards are a model. And now Ben looks for two cards without a common letter. The first and the second one have $$P$$ in common, the first and the third one have $$Q$$, and the second and the third one have $$R$$. His sentence is false for this model, as it has to be, because the opposite was on the paper. They could have left the game at home, says Cleo, and a pair of scissors would have been enough.

The Skeptic wants to know whether this also works with other axioms. Cleo explains to him how she has made the cards. Her paper with the answers is a building plan, she says. The points are the names on the paper, and a point is put on a line if the paper says that it lies there. For this she needs an answer to every question, because otherwise she would not know what to do with some of the points. And if the paper says that there is something, for example a point that is not on the line $$PQ$$, then it needs a name, such as $$R$$, because only things with a name are built. If she follows the plan, everything on the paper is true for the things that she has built. The axioms are on the paper, and so the things are a model of the axioms. The opposite of the sentence is on the paper too, and so the sentence is false for this model.

She can always answer one more question, and she can always write down one more name. Only one thing would make the plan useless, and this is a contradiction. Nobody can build a thing in which $$P$$ lies on a line and does not lie on it. The Skeptic is sure that this will happen sooner or later, and he has two objections.

His first objection is that Cleo may get stuck. There may be a question for which "yes" leads to a contradiction, and "no" leads to a contradiction too. Cleo shows him one of her questions. Is there a line on which $$P$$ and $$R$$ lie? The answer "no" would contradict the first axiom, she says, but this only means that the answer "yes" follows from the axioms. In the same way, whenever "no" leads to a contradiction, "yes" follows from the sentences that are already on the paper. And whenever "yes" leads to a contradiction, "no" follows from them. If both happened for the same question, then both "yes" and "no" would follow from these sentences, and so they would have contradicted each other before the question was asked. But Cleo has begun without a contradiction, and so for every question at least one of the two answers is possible.

The second objection of the Skeptic is that there may be infinitely many questions. Cleo can answer them one after another, and there may be no contradiction after any single answer. But this does not mean, he says, that there is no contradiction in all the answers together. Now Ada answers him. If there were a contradiction, she says, then it would have a proof, and a proof is a finite list of sentences. So it could use only finitely many of the answers, for example those to the questions 2, 3 and 5. But these three answers were already on the paper after question 5, and so the contradiction would have been there after question 5. The Skeptic has just admitted that there was none (Figure 7).

<figure>
  <img src="{{ site.baseurl }}/images/posts/proofs-and-models/7.png" alt="Figure 7: A contradiction in the infinite list would have appeared after finitely many answers" loading="lazy">
  <figcaption>Figure 7: A contradiction in the infinite list would have appeared after finitely many answers</figcaption>
</figure>

So they do not need any luck. If there is no proof of a sentence, there is always a model for which it is false. This is the **completeness theorem**, which Kurt Gödel proved in 1929. It holds for all axioms that speak about single things, such as points and lines, and not about collections of them. The method with the names was found by Leon Henkin twenty years later (Figure 8).

<figure>
  <img src="{{ site.baseurl }}/images/posts/proofs-and-models/8.png" alt="Figure 8: If there is no proof of a sentence, there is always a model for which it is false" loading="lazy">
  <figcaption>Figure 8: If there is no proof of a sentence, there is always a model for which it is false</figcaption>
</figure>

## Can the computer search for models too?

Now Cleo knows what was wrong with her idea. It is possible that a sentence has no proof and the opposite has none either. But if it has no proof, there is a model for which it is false. So the computer has to search for a proof and for a model at the same time, and one of the two must exist.

She switches it on again, and it goes through the models, first those with three points and then those with four. After less than a second it stops. Ben's sentence is false for a model with three points, and it is the one that Cleo has cut out. The opposite is false for a model with four points, in which every line has only two points. Ben looks at his notebooks. It has taken him three weeks, and four points would have been enough.

The Skeptic has finally taken off his coat. But there may be a sentence that is false only for models with infinitely many points, he says, and the computer cannot reach them by counting. Then it has to make them from names, says Cleo, and for each question it has to find out whether the axioms give an answer. She stops, because she has noticed what this means. It has to find out whether there is a proof, and this is what the Skeptic has asked at the beginning.

Ada tells her that nobody could have done it better. In 1936, Alonzo Church and Alan Turing showed that no computer program can tell for all axioms and all sentences whether there is a proof. So there is always a proof or a model, she says, but there is no method that always finds out which of the two it is. The Skeptic is satisfied with this answer, and nobody can remember that this has ever happened before.

## Closing

On the next Friday Ben comes to the card evening again, and he has brought a new copy of the book. Before he did anything else, he read all the axioms for the cards. The fourth one says that through every point beside a line, there is a line that never meets the first one. It is false for the cards, and with its help the proof of the theorem is so short that Ben can say it by heart.

The Skeptic asks him how he knows that there is no page missing in this one. Ben laughs, and then he begins to count the pages.

## Notes

- **The names of things.** It is told of David Hilbert that he once said that instead of points, lines and planes, one could also speak of tables, chairs and beer mugs. What matters is only that the axioms are true for them.
- **The cards.** The set of seven cards is known as the Fano plane, after Gino Fano, who described it in 1892. The game Dobble, which is also sold as Spot It!, is made in the same way, but it has eight pictures on every card, and any two cards have exactly one picture in common. So one can also play with our seven cards by looking for the picture that two cards have in common.
- **The search for both proofs.** Cleo's first idea is not always wrong. There are formal systems in which every sentence has a proof, or its opposite has one, and then the computer always stops. Alfred Tarski showed this for a system of axioms for the ordinary plane, if the sentences speak only about points and not about collections of them.
- **The completeness theorem.** Gödel's own proof was different from the one in the article. In general, two names can stand for the same thing, and it is one of the questions whether they do. And whenever it is written down that there is something with a certain property, a new name is needed for it. Such a name can never cause a contradiction. It has not been used before, and so nothing else is written about it. If it led to a contradiction, then it would follow that there is no such thing, and this would contradict what is already on the paper. The logic for which the theorem holds, with sentences about single things and not about collections of them, is called first-order logic. The theorem does not contradict Gödel's incompleteness theorems, which are the subject of [another article]({% post_url 2026-12-25-godels-incompleteness-theorems %}). They say that for some axioms, there are always sentences that can be neither proved nor refuted, and so these sentences are true for some models and false for others.
- **The search for models.** To check a model with finitely many points, the computer can simply try out everything, and this is why the search for small models works. For some axioms there are only infinite models. For example, this is the case if there is a first point, and after every point there comes another one, and no two points are followed by the same point, and the first point does not follow any other one.

## References

- Kurt Gödel, *Die Vollständigkeit der Axiome des logischen Funktionenkalküls*, 1930
- Alonzo Church, *A note on the Entscheidungsproblem*, 1936
- Alan Turing, *On computable numbers, with an application to the Entscheidungsproblem*, 1936
- Leon Henkin, *The completeness of the first-order functional calculus*, 1949
- Alfred Tarski, *A decision method for elementary algebra and geometry*, 1948
