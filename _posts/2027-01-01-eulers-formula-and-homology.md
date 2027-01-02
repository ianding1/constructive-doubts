---
layout: post
title: "Euler's Formula and Homology"
subtitle: "Why does Euler's formula fail for a coffee cup?"
description: "Points minus edges plus faces is 2 for a cube and 0 for a coffee cup. Where the difference comes from, and how homology defines a hole by the loops around it."
date: 2027-01-01 09:00:00 -0800
tags: [algebra]
featured: true
---
It has been raining all Sunday. Lunch is over, but the friends are still sitting at Cora's kitchen table. Ben is talking about a formula that he has liked since he was at school. Take any solid body with flat faces, he says, and count its points, its edges and its faces. A cube has 8 points, 12 edges and 6 faces, and $$8-12+6$$ is 2. With every other body that he has tried, the result was 2 as well. If $$V$$, $$E$$ and $$F$$ are the numbers of points, edges and faces, then

$$V-E+F=2.$$

This is Euler's formula. "The body does not even have to have flat faces," says Ben, and he takes the glass of water that is standing in front of him.

<!--more-->

## What is wrong with the cup?

A glass has no edges that could be counted, so Ben empties it, dries it and draws them himself with a felt pen. He draws a circle wherever the surface makes a turn, around the bottom and on both sides of the rim. This is not enough yet, because the wall between two circles is a ring, and a face must not have a hole in the middle. So he cuts each ring open with another line. Then he counts, and the result is 2.

Cora finishes her coffee and pushes her cup across the table. It is like the glass, except that it has a handle. Ben draws the same lines, cuts the handle open as well, and counts again (Figure 1).

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/1.png" alt="Figure 1: The glass and the cup with the lines that Ben has drawn" loading="lazy">
  <figcaption>Figure 1: The glass and the cup with the lines that Ben has drawn</figcaption>
</figure>

This time, the result is 0. Ben thinks that he must have made a mistake, but Cora checks the lines and counts again, and she gets 0 too.

"If the counting is right," says the Skeptic, "then something is wrong with the formula or with the cup."

## Are the curved lines to blame?

Ben suspects that the curved lines are to blame. If he is right, then a body with straight edges has to give 2, even if one can put a finger through it as through the handle of the cup. Cora has thin wooden sticks and cardboard in the next room, and she builds a cube, a picture frame, and another frame with two windows. The front of a frame is a ring like the wall of the glass, so she cuts it open in the corners (Figure 2).

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/2.png" alt="Figure 2: Three bodies with straight edges and flat faces" loading="lazy">
  <figcaption>Figure 2: Three bodies with straight edges and flat faces</figcaption>
</figure>

The curved lines were not to blame. Ben looks at the three results for a while. "Every hole takes away 2," he says then.

"Then your glass has no hole," says the Skeptic. "I wonder where the water was."

Ben explains that the place for the water is only a hollow, and not a hole. If the glass were made of clay, the hollow could be pushed out slowly until a round lump was left. This cannot be done with the cup, because the handle would have to be torn off, or the gap closed.

The Skeptic finds a small box on the shelf, puts it inside the cardboard cube and closes the lid. He wants the others to think of a solid cube with an empty space in the middle. Its surface has two parts, one outside and one inside, which are not connected (Figure 3).

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/3.png" alt="Figure 3: A cube with an empty space inside. Its surface has two separate parts" loading="lazy">
  <figcaption>Figure 3: A cube with an empty space inside. Its surface has two separate parts</figcaption>
</figure>

"This is a hole as well," he says, "and it has added 2."

Nobody has an answer to this. "You have counted five or six things," says the Skeptic, "and you tell me that the result depends on the holes. Perhaps it depends on something else that you have not noticed. And when I show you a hole that does not fit, you will tell me that it is not a hole."

Ben has to admit that he cannot say what a hole is.

## Why does the result stay the same?

Ada has not said anything for a while. She has taken the cube and drawn a diagonal across one of its faces, and then she has marked a point in the middle of an edge. Each time, the numbers have changed, but the result is still 2 (Figure 4).

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/4.png" alt="Figure 4: One more line on the cube, and one more point. The numbers change, and the result does not" loading="lazy">
  <figcaption>Figure 4: One more line on the cube, and one more point. The numbers change, and the result does not</figcaption>
</figure>

Ada wonders why the result stays the same, and looks at what she has added. The diagonal is a new edge, but it also divides a face into two, so there is one more face as well. In $$V-E+F$$, the edge counts as $$-1$$ and the face as $$+1$$, and they cancel out. The new point divides an edge into two, so there is one more point and one more edge, and these cancel out too.

"Perhaps the same is true for the rest of the cube," says Ada. Most of the points, edges and faces that the cube had from the beginning may cancel out in the same way. Then the result only depends on the few that are left over, and she would like to know which ones they are.

But nobody can see on the finished cube which edge cancels out with which face. So Cora clears the table. The friends will begin with nothing and add the points, edges and faces one at a time, and Ben will write down what each of them changes.

## What does each piece change?

Cora chooses the smallest body that she can make, a pyramid with a triangular base.

First, she puts the points on the table. All that can be said so far is that they are separate, so Ben begins a column for the **number of pieces**, which he calls $$b_0$$. A piece is everything that is connected, whether it is a single point or a large part of the body. At the moment, each of the four points is a piece of its own, so $$b_0=4$$.

Then come the edges. The first ones connect pieces that were separate. Each of them makes one piece out of two, so $$b_0$$ goes down by 1 each time, until everything is connected and $$b_0=1$$ (Figure 5).

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/5.png" alt="Figure 5: The first edges connect the points, and the number of pieces goes down" loading="lazy">
  <figcaption>Figure 5: The first edges connect the points, and the number of pieces goes down</figcaption>
</figure>

There are still some edges on the table, and Cora puts in the next one. Its two ends are already connected by a path along the other edges, as the left side of Figure 6 shows, so the new edge does not join anything. Instead, one can now go along the path and come back along the new edge. This is a **loop**, and Ben begins a second column, for the **number of loops**, which he calls $$b_1$$. Now $$b_1=1$$, and $$b_0$$ has not changed.

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/6.png" alt="Figure 6: Left: the two marked points are already connected by the purple path. Right: the new edge closes the path and makes a loop" loading="lazy">
  <figcaption>Figure 6: Left: the two marked points are already connected by the purple path. Right: the new edge closes the path and makes a loop</figcaption>
</figure>

So there are two cases when an edge is added. If its ends belong to different pieces, $$b_0$$ goes down by 1. If they already belong to the same piece, $$b_1$$ goes up by 1.

The last edge belongs to the floor of the pyramid. When Cora puts it in, two triangles are closed at the same time, one of the sides and the floor. "Two more," says Ben, and he wants to raise $$b_1$$ from 2 to 4. But Ada has noticed that the loop around the floor can be put together from the loops around the three sides. In Figure 7, every edge that leads up to the top is drawn twice, once for each of the two sides that meet there. These pairs cancel out, and only the loop around the floor remains.

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/7.png" alt="Figure 7: The loops around the three sides, and what remains when they are put together" loading="lazy">
  <figcaption>Figure 7: The loops around the three sides, and what remains when they are put together</figcaption>
</figure>

So the loop around the floor is nothing new. $$b_1$$ should only count loops that cannot be put together from the others, and with all the edges in place, $$b_1=3$$.

Now Cora glues on the faces, and she begins with the sides of the pyramid. Each side covers a loop, and Ben takes this loop off the list, so from now on, $$b_1$$ is the number of loops that are still open. When all the sides are in place, $$b_1=0$$ (Figure 8).

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/8.png" alt="Figure 8: Left: the first side covers a loop. Right: the three sides also cover the green loop, because it is their boundary" loading="lazy">
  <figcaption>Figure 8: Left: the first side covers a loop. Right: the three sides also cover the green loop, because it is their boundary</figcaption>
</figure>

The loop around the floor, which is green in the figure, still looks open, because the floor is missing. But this loop is the **boundary** of the three sides together, and the sides already cover it like a tent, so it does not count as an open loop.

Cora puts in the floor, and Ben wants to take the next loop off the list, but the list is empty. What has changed is that the surface is now closed, with an empty space inside (Figure 9). Ben begins a third column, for the **number of closed surfaces**, which he calls $$b_2$$. Now $$b_2=1$$.

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/9.png" alt="Figure 9: The floor does not cover an open loop. It closes the surface" loading="lazy">
  <figcaption>Figure 9: The floor does not cover an open loop. It closes the surface</figcaption>
</figure>

So there are also two cases when a face is added. If its boundary is an open loop, $$b_1$$ goes down by 1. If its boundary has already been covered, $$b_2$$ goes up by 1.

The pyramid is finished. It has one piece, no open loop and one closed surface: $$b_0=1$$, $$b_1=0$$ and $$b_2=1$$.

Ben reads his three columns from top to bottom and calculates $$b_0-b_1+b_2$$ for every step. When a point is added, the result goes up by 1. When an edge is added, it goes down by 1 in both cases, and when a face is added, it goes up by 1 in both cases. This is exactly what happens to $$V-E+F$$. Both results begin at 0 and change in the same way at every step, so they are always equal:

$$V-E+F=b_0-b_1+b_2.$$

Nothing in this depends on the pyramid, so it is true for everything that can be built from points, edges and faces.

## Where has the 2 gone?

Now the friends can look for the 2 that the frame has lost, and they build the frame again in the same way. Some of the edges connect the points, and every other edge makes a loop. Then Cora glues on the faces, and Ben crosses out one loop after the other. The last face closes the surface. There are no more faces, but on Ben's list, two loops are still open.

Cora looks for these two loops and marks each of them with a thread. One of them runs around the window, and the other one runs around the wood of the frame, like a ring on a finger (Figure 10). Only the surface counts here, so the frame is empty inside like a tube, and this second loop goes around the empty space in the tube. The three numbers are 1, 2 and 1, and $$1-2+1=0$$.

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/10.png" alt="Figure 10: The boundary of a face, and the two loops on the frame that are not the boundary of anything" loading="lazy">
  <figcaption>Figure 10: The boundary of a face, and the two loops on the frame that are not the boundary of anything</figcaption>
</figure>

Ben takes the cup, and now he knows what he is looking for. One loop runs down along the handle and then back up along the wall, so it goes around the gap that one can put a finger through. The other loop runs around the handle itself, like the thread around the wood of the frame (Figure 11).

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/11.png" alt="Figure 11: The two open loops on the cup" loading="lazy">
  <figcaption>Figure 11: The two open loops on the cup</figcaption>
</figure>

Neither of these two loops is the boundary of a part of the surface, so $$b_1=2$$ for the cup, just as for the frame. In $$b_0-b_1+b_2$$, the number $$b_1$$ is subtracted, and this is why one handle or one window makes the result smaller by 2.

The Skeptic points at the rim of the glass. "Here is a loop as well," he says, "and it looks open to me."

Ada compares the glass with the pyramid before the floor was put in. There, the three sides covered the loop around the floor. Here, the inner wall and the bottom do the same for the rim, because the rim is the boundary of the two together (Figure 12).

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/12.png" alt="Figure 12: The loop around the rim is the boundary of the inner wall and the bottom together" loading="lazy">
  <figcaption>Figure 12: The loop around the rim is the boundary of the inner wall and the bottom together</figcaption>
</figure>

So this loop is covered, and for the glass, $$b_1=0$$.

The cube with the empty space inside is still on the table. Compared with an ordinary cube, there is no additional open loop. But there is a second surface inside. This surface is a piece of its own, and it is closed, so $$b_0$$ and $$b_2$$ both go up by 1, and this is why the result is larger by 2.

"So you are telling me that it is not a hole," says the Skeptic.

"It is a hole of another kind," says Ben, and shows him the third column.

An ordinary cube is one piece, has no open loop and is one closed surface, and $$1-0+1=2$$. The glass and the pyramid have the same three numbers, and so has every other body that Ben had tried before. This is where the 2 in Euler's formula comes from.

## How would a machine find a hole?

The Skeptic has picked up the finished frame. Ben has written down that $$b_1=2$$, but on this frame, one can find many more loops that are open. One of them runs along the edge of the window, and another one along the outer edge of the front. And there is a ring around the frame at each of its four corners (Figure 13).

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/13.png" alt="Figure 13: Some of the open loops on the frame. Left: loops around the window. Right: rings around the frame" loading="lazy">
  <figcaption>Figure 13: Some of the open loops on the frame. Left: loops around the window. Right: rings around the frame</figcaption>
</figure>

"So why is $$b_1$$ not 6?" asks the Skeptic.

"The four rings are all the same ring," says Ben, "only in different places."

"You can see that," says the Skeptic. "Can you also explain it to somebody who cannot?"

Ben tries, but it turns out that he would first have to explain what a loop is. Until now, they have recognized the loops by looking at them, and nobody has said what a loop is.

Cora likes the question. She wants to find a method that even a machine could follow, and a machine cannot look at the frame at all. She would give it three lists: the points, the edges with their two ends, and the faces with the edges around them. A hole is not in any of these lists, because there is nothing there. With the lists alone, the machine has to answer three questions.

The questions are the same for a flat surface, where they are easier to draw. So Cora takes a sheet of squared paper and cuts out a square or two. The squares that are left are the faces.

**Are some given edges a loop?** The machine goes through the points and counts how many of the edges meet at each of them (Figure 14). If only one edge arrives at a point, the way ends there, and the edges are not a loop. In a loop, every edge that arrives at a point is followed by another one that leads away from it, so at every single point, the number is even.

Ada adds that the edges do not have to be in one piece. If the machine is given two separate loops at the same time, the number is again even at every point, as on the right of Figure 14. By this rule, two loops taken together are also a loop.

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/14.png" alt="Figure 14: Green points: an even number of edges meet there. Red points: an odd number" loading="lazy">
  <figcaption>Figure 14: Green points: an even number of edges meet there. Red points: an odd number</figcaption>
</figure>

**Is a loop covered?** When some faces are put together into a larger surface, every edge inside it belongs to two faces and cancels out, as on the pyramid. The edges that are left are the boundary of this surface. So what the machine has to find is a surface whose boundary is exactly the given loop. If there is one, the loop is covered. If there is none, the loop is open, and it goes around a hole (Figure 15).

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/15.png" alt="Figure 15: Left: the loop is the boundary of the green surface. Right: it is not the boundary of any surface, because the square in the middle is missing" loading="lazy">
  <figcaption>Figure 15: Left: the loop is the boundary of the green surface. Right: it is not the boundary of any surface, because the square in the middle is missing</figcaption>
</figure>

**Do two open loops go around the same hole?** Here, Cora does not know how to go on. The machine has never heard of a hole, so it cannot compare two of them. Ada suggests that the machine should take the two loops together. This is also a loop, so the second question can be asked about it: is it covered? If each of the two loops is open, but together they are covered, they go around the same hole. This is the case on the left of Figure 16. One loop could be pushed over the green surface until it lies on the other one. On the right, the two loops are open even when they are taken together, so they go around different holes.

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/16.png" alt="Figure 16: Each of these loops is open. Left: together, they are the boundary of the green surface. Right: even together, they are open" loading="lazy">
  <figcaption>Figure 16: Each of these loops is open. Left: together, they are the boundary of the green surface. Right: even together, they are open</figcaption>
</figure>

Now the friends can go back to the frame and its six loops. At the ends of the upper bar, there are two of the rings. The bar has four faces, and together, they form a tube that is open at both ends. The boundary of this tube is exactly the two rings (Figure 17), so the two rings together are covered.

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/17.png" alt="Figure 17: The four faces of the upper bar. When they are put together, only the rings at the two ends are left" loading="lazy">
  <figcaption>Figure 17: The four faces of the upper bar. When they are put together, only the rings at the two ends are left</figcaption>
</figure>

This is the answer to the Skeptic's question. The machine counts the two rings as one and goes on to the next corner, until only one of the four is left. Of the two loops around the window, only one is left as well, because the two together are the boundary of the front. But a ring and a loop around the window are open even when they are taken together. Two of the six loops remain, and every other open loop can be put together from them. This is why $$b_1$$ is 2.

## How can they find all the loops?

If the machine is given a collection of edges, it can now decide whether this is a loop, and whether the loop is covered. Ben needs more than this. In his formula, $$b_1$$ is the number of holes in the whole body, and to count the holes, he needs all the loops that are open. Cora wants to do this in two steps: first, she finds all the loops, and then, she finds the covered ones and leaves them out.

For the first step, Cora does not look at one collection of edges, but at all of them together. She sends every collection of edges to a collection of points, namely the points at which an odd number of its edges meet. This is called a **map**, and she writes it as $$\partial_1$$. A path is sent to its two end points. A loop has no such points, so it is sent to the empty collection, which is written as 0 (Figure 18).

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/18.png" alt="Figure 18: The map ∂₁ sends a path to its two end points, and a loop to 0" loading="lazy">
  <figcaption>Figure 18: The map ∂₁ sends a path to its two end points, and a loop to 0</figcaption>
</figure>

So among all the collections of edges, the loops are exactly the ones that $$\partial_1$$ sends to 0. Everything that a map sends to 0 is called its **kernel**, and it is written as $$\ker\partial_1$$.

For the second step, the same can be done for surfaces. A surface is a collection of faces, and Cora sends every collection of faces to a collection of edges, namely the edges at which an odd number of its faces meet. An edge inside the surface belongs to two faces, so it is not among them, and what is left is the boundary. This is a second map, and she writes it as $$\partial_2$$ (Figure 19).

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/19.png" alt="Figure 19: The map ∂₂ sends the green squares to their boundary. This is a loop, so ∂₁ sends it to 0" loading="lazy">
  <figcaption>Figure 19: The map ∂₂ sends the green squares to their boundary. This is a loop, so ∂₁ sends it to 0</figcaption>
</figure>

A loop is covered if it is the boundary of a surface. So among all the loops, the covered ones are exactly those to which $$\partial_2$$ sends some surface. All the results of a map are called its **image**, and the image of $$\partial_2$$ is written as $$\operatorname{im}\partial_2$$.

The two maps can be used one after the other:

$$\mathsf{faces}\xrightarrow{\;\partial_2\;}\mathsf{edges}\xrightarrow{\;\partial_1\;}\mathsf{points}$$

The boundary of a surface is always a loop, so after both maps, the result is always 0. In other words, $$\operatorname{im}\partial_2$$ lies inside $$\ker\partial_1$$ (Figure 20).

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/20.png" alt="Figure 20: The covered loops are in the image of ∂₂ and in the kernel of ∂₁. The open loop on the right is only in the kernel" loading="lazy">
  <figcaption>Figure 20: The covered loops are in the image of ∂₂ and in the kernel of ∂₁. The open loop on the right is only in the kernel</figcaption>
</figure>

The holes are in the difference between the kernel and the image. If the image is the whole kernel, every loop is covered, and there is no hole. Otherwise, some loops are open. Ada writes this down in the form of a fraction:

$$H_1=\frac{\ker\partial_1}{\operatorname{im}\partial_2}.$$

"You are dividing loops by loops," says the Skeptic.

"The line means that everything below it is ignored," says Ada. "Here, these are the covered loops. So two loops are the same if the two together are covered."

What she has written down is called the first **homology**. Now they only have to count the loops in it. As on the pyramid, a loop that can be put together from the others does not count. The result is called the **dimension** of $$H_1$$, and it is the number in Ben's formula:

$$b_1=\dim H_1.$$

## What about the other two numbers?

Ben looks at his two other columns. $$b_0$$ is the number of pieces, and $$b_2$$ is the number of closed surfaces. "Then these must come from the two maps as well," he says. So far, he has only counted them while a body was being built, and he leaves it to the others to find out how.

**The number of pieces, $$b_0$$.** Ada begins with all the points. If two of them belong to the same piece, there is a path between them, and $$\partial_1$$ sends this path to the two points (Figure 21). Such points should count as one, so that one point is left for every piece.

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/21.png" alt="Figure 21: Left: the two points are the boundary of a path. Right: there is no path that ends at these two points" loading="lazy">
  <figcaption>Figure 21: Left: the two points are the boundary of a path. Right: there is no path that ends at these two points</figcaption>
</figure>

So Ada can write the same kind of fraction as before, in which the two ends of every path count as the same point:

$$H_0=\frac{\mathsf{points}}{\operatorname{im}\partial_1}.$$

The number of pieces is $$b_0=\dim H_0$$.

**The number of closed surfaces, $$b_2$$.** Cora takes the small box out of the cardboard cube and closes the lid again. Now every edge of the cube belongs to two faces, so $$\partial_2$$ sends the six faces to 0. Then she removes the lid, and the four edges around the opening are left (Figure 22). This means that the closed surfaces are the kernel of $$\partial_2$$:

$$H_2=\ker\partial_2.$$

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/22.png" alt="Figure 22: The map ∂₂ sends a closed surface to 0. If the top of the box is missing, it sends the other five faces to the edges around the opening" loading="lazy">
  <figcaption>Figure 22: The map ∂₂ sends a closed surface to 0. If the top of the box is missing, it sends the other five faces to the edges around the opening</figcaption>
</figure>

As with the loops, a surface that can be put together from the others does not count, so $$b_2=\dim H_2$$.

**All three together.** By now, there are many names on the table, and Ben asks Cora to write them down once more. There are two maps. $$\partial_2$$ sends a surface to the edges around it, and $$\partial_1$$ sends a path to its two ends. Each map has a kernel and an image:

- $$\ker\partial_2$$ contains the closed surfaces.
- $$\operatorname{im}\partial_2$$ contains the loops that are covered by a surface.
- $$\ker\partial_1$$ contains all the loops.
- $$\operatorname{im}\partial_1$$ contains the pairs of points that are joined by a path.

The homology is made from these:

- $$H_0=\mathsf{points}/\operatorname{im}\partial_1$$ contains the points, where two points that are joined by a path count as one.
- $$H_1=\ker\partial_1/\operatorname{im}\partial_2$$ contains the loops that are not covered, where two loops around the same hole count as one.
- $$H_2=\ker\partial_2$$ contains all the closed surfaces.

Cora draws all of this on one sheet (Figure 23).

<figure>
  <img src="{{ site.baseurl }}/images/posts/eulers-formula/23.png" alt="Figure 23: The two maps on one sheet. The lengths of the three lines are F, E and V, and parts of the same color have the same length" loading="lazy">
  <figcaption>Figure 23: The two maps on one sheet. The lengths of the three lines are F, E and V, and parts of the same color have the same length</figcaption>
</figure>

In $$V-E+F$$, the parts of the same color cancel out, and only the purple ones are left. So this is what Ben's formula says:

$$\begin{aligned}&V-E+F\\[4pt]&\quad=\dim H_0-\dim H_1+\dim H_2.\end{aligned}$$

This is also the answer to what Ada wanted to know when she looked at the cube. Everything that is a boundary cancels out, together with the thing that it is the boundary of. Left over are the collections that have no boundary and are not a boundary themselves.

"So the result depends on the pieces, the holes and the closed surfaces, and on nothing else," says Ben.

## Closing

Cora wants to have her table back, because it is time to cook. Ben washes the glass and the cup. The felt pen comes off easily, and when he puts them on the rack, nobody could tell where the lines were.

The Skeptic is still holding the last sheet of paper. There are three lines on it and two maps, and the rule that going along both of them always gives 0. He turns the sheet over, but the back is empty.

"The cup is not in here any more," he says. "If somebody gave me this sheet and told me nothing else, I could calculate its holes. But they would be holes in what?"

Ada takes the sheet and looks at it under the lamp. Outside, the rain has stopped, and Cora asks who wants to cut the onions.

## Notes

- **History.** Euler described his formula in a letter in 1750. In a memoir of 1812–13, Simon Lhuilier examined the exceptions, among them bodies with windows and bodies with an empty space inside. Henri Poincaré extended the formula to any number of dimensions in the 1890s, and his *Analysis Situs* is the beginning of homology. The numbers $$b_0$$, $$b_1$$ and $$b_2$$ are called Betti numbers, after Enrico Betti. Around 1925, Emmy Noether pointed out that one should study the groups, like $$H_1$$, and not only the numbers.
- **The algebra.** The collections of edges form a vector space over the field with two elements, in which $$1+1=0$$. This is why an edge that appears twice cancels out. The fraction $$\ker\partial_1/\operatorname{im}\partial_2$$ is a quotient space, and the parts of the same color in Figure 23 have the same length by the rank-nullity theorem.
- **Solid bodies.** All the bodies here are empty inside. If a body also has solid parts, a third map, $$\partial_3$$, sends each of them to the surface around it, and $$H_2$$ becomes $$\ker\partial_2/\operatorname{im}\partial_3$$.
- **Other ways of drawing the lines.** If the lines on a body are drawn differently, the points, edges and faces change, but the homology stays the same. It also stays the same when the body is bent or stretched. Both are theorems, and their proofs need more work.
- **Loops that have to be used twice.** On some surfaces, there is a loop that is not a boundary, but going around it twice gives a boundary. This happens if opposite points of a sphere are treated as the same point. To see it, the direction of the edges has to be taken into account, and then the three numbers alone are not enough. This is one of the reasons for using groups.

## References

- Henri Poincaré, *Analysis Situs*, 1895
- Imre Lakatos, *Proofs and Refutations*, 1976
- David S. Richeson, *Euler's Gem*, 2008
