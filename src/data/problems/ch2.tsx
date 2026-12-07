import type { Problem } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { datasetStats as S } from '../datasets/stats'

// Exam-style problems for Chapter 2 (Lecture 2: sample spaces, axioms, counting, independence,
// conditional probability, total probability, Bayes). Every number is verified in
// scripts/checks/problems-ch2.mjs. Reading Boost Trial numbers are synthetic.
export const problems: Problem[] = [
  {
    id: 'ch2-p1',
    title: 'Overlap from a union',
    level: 'core',
    topic: 'Probability axioms and their consequences',
    points: 4,
    statement: (
      <p>
        P(A) = 0.5, P(B) = 0.4 and P(A ∪ B) = 0.7. Find P(AB) and decide whether A and B are independent.
      </p>
    ),
    solution: (
      <>
        <p>Rearrange P(A ∪ B) = P(A) + P(B) − P(AB):</p>
        <MathBlock math="P(AB) = 0.5 + 0.4 - 0.7 = 0.2" />
        <p>
          Independence requires P(AB) = P(A)P(B) = 0.5 × 0.4 = 0.2. It holds, so A and B are independent.
        </p>
        <p>Meaning: the overlap is exactly what you would expect if knowing A told you nothing about B.</p>
      </>
    ),
    answer: 'P(AB) = 0.2; independent',
  },
  {
    id: 'ch2-p2',
    title: 'Two friends on a random committee',
    level: 'core',
    topic: 'Counting: combinations',
    points: 4,
    statement: (
      <p>
        A committee of 3 is drawn at random (without replacement, order irrelevant) from 10 people. What is the
        probability that two particular friends, Ana and Ben, are both on it?
      </p>
    ),
    solution: (
      <>
        <p>
          All committees are equally likely, so count. Sample space: <MathBlock inline math="\binom{10}{3} = 120" />.
          Committees with both friends: the third seat goes to one of the other 8 people, so 8 committees.
        </p>
        <MathBlock math="P = \frac{8}{120} = \frac{1}{15} \approx 0.067" />
        <p>
          Check by sequential reasoning: P(Ana on it) = 3/10, and given Ana is on it, Ben must take one of the 2
          remaining seats among 9 people: 2/9. Product: 6/90 = 1/15.
        </p>
        <p>Meaning: both routes agree because the counting and the conditional-probability views describe the same experiment.</p>
      </>
    ),
    answer: '1/15 ≈ 0.067',
  },
  {
    id: 'ch2-p3',
    title: 'Assignment probabilities in a matched-pair trial',
    level: 'exam',
    topic: 'Counting, independence (applied to random assignment)',
    points: 10,
    statement: (
      <>
        <p>
          The synthetic Reading Boost Trial has {S.rct.schools} schools grouped into 30 matched pairs. In each pair a fair
          coin picks one school for tutoring, independently across pairs.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>What is the probability that a given school is treated? How many possible assignments are there?</li>
          <li>For two schools in the <em>same</em> pair, find P(both treated). For two schools in <em>different</em> pairs, find P(both treated).</li>
          <li>Compare with complete randomization: 30 of the 60 schools chosen at random with no pairing. How many assignments are possible, and what is P(two given schools both treated)?</li>
          <li>Under each design, are the events &ldquo;school i treated&rdquo; and &ldquo;school j treated&rdquo; independent?</li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>
          (a) Each pair is a fair coin, so P(treated) = 1/2. Each of the 30 pairs has 2 outcomes; by the multiplication
          rule there are <MathBlock inline math="2^{30} \approx 1.07" /> billion assignments, all equally likely.
        </p>
        <p>
          (b) Same pair: exactly one is treated, so the events &ldquo;i treated&rdquo; and &ldquo;j treated&rdquo; are
          disjoint and P(both) = 0. Different pairs: the coins are independent, so P(both) = (1/2)(1/2) = 1/4.
        </p>
        <p>(c) Complete randomization: every set of 30 schools is equally likely.</p>
        <MathBlock math="\binom{60}{30} \approx 1.18 \times 10^{17}, \qquad P(\text{both}) = \frac{30}{60}\cdot\frac{29}{59} = \frac{29}{118} \approx 0.2458" />
        <p>
          (d) Pairs, different pairs: 1/4 = (1/2)(1/2), independent. Pairs, same pair: 0 ≠ 1/4, dependent (disjoint
          events with positive probability are never independent). Complete randomization: 0.2458 ≠ 0.25, slightly
          dependent, because once i takes a treated slot only 29 of the 59 remaining slots are treated.
        </p>
        <p>
          Classic mistake: assuming two schools&apos; assignments are independent just because each is a 50:50 draw.
          Meaning: pairing restricts the assignments to a much smaller set that is always balanced within pairs; every
          school still has a 1/2 chance of treatment.
        </p>
      </>
    ),
    answer: '(a) 1/2, 2^30; (b) 0 and 1/4; (c) C(60,30), 29/118 ≈ 0.246; (d) independent only across different pairs',
  },
  {
    id: 'ch2-p4',
    title: 'Who attended? Bayes in the Reading Boost Trial',
    level: 'exam',
    topic: 'Total probability and Bayes’ theorem',
    points: 10,
    statement: (
      <>
        <p>
          In the synthetic trial half of the {S.rct.n} students are in treated schools. The share who attended tutoring is{' '}
          {S.rct.attendance.treated} in treated schools and {S.rct.attendance.control} in control schools. Pick a student at random.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>Find P(attended) using the law of total probability.</li>
          <li>Find P(treated school | attended).</li>
          <li>Find P(treated school | did not attend).</li>
          <li>Are &ldquo;attended&rdquo; and &ldquo;treated&rdquo; independent? Explain what a student who says &ldquo;P(attend | treated) is 0.68, so 68% of attendees were in treated schools&rdquo; got wrong.</li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>Let T = treated school, A = attended. P(T) = P(Tᶜ) = 0.5.</p>
        <p>(a) Partition on T:</p>
        <MathBlock math="P(A) = (0.6842)(0.5) + (0.0517)(0.5) = 0.36795 \approx 0.368" />
        <p>(This matches the file: 883 of 2,400 students attended.)</p>
        <p>(b) Bayes:</p>
        <MathBlock math="P(T \mid A) = \frac{(0.6842)(0.5)}{0.36795} \approx 0.930" />
        <p>(c) Use the complements P(Aᶜ | T) = 0.3158 and P(Aᶜ | Tᶜ) = 0.9483:</p>
        <MathBlock math="P(T \mid A^c) = \frac{(0.3158)(0.5)}{(0.3158)(0.5) + (0.9483)(0.5)} = \frac{0.3158}{1.2641} \approx 0.250" />
        <p>
          (d) Not independent: P(T | A) ≈ 0.93 is far from P(T) = 0.5. The student confused P(A | T) with P(T | A).
          The first is the share of treated students who attended (0.68); the second is the share of attendees who were
          treated (0.93). They differ because almost nobody in control schools attended. Classic mistake: swapping the
          two sides of a conditional.
        </p>
        <p>
          Meaning: attendance is driven mostly by assignment, which is what later lets assignment serve as an instrument
          for attendance (Chapters 14 and 19). The data are synthetic.
        </p>
      </>
    ),
    answer: '(a) ≈ 0.368; (b) ≈ 0.930; (c) ≈ 0.250; (d) dependent; P(A|T) ≠ P(T|A)',
  },
  {
    id: 'ch2-p5',
    title: 'A screening test, then a second test',
    level: 'exam',
    topic: 'Bayes’ theorem and base rates',
    points: 10,
    statement: (
      <>
        <p>
          A (hypothetical) reading-difficulty screen is used on children; 4% have the difficulty. The screen is positive with
          probability 0.90 for a child who has it and 0.10 for a child who does not.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>Find P(positive).</li>
          <li>Find P(difficulty | positive).</li>
          <li>A positive child takes a second, independent run of the same screen (independent given the child&apos;s true status) and is positive again. Find the new posterior.</li>
          <li>Name the mistake made by someone who says the answer to (b) is 90%.</li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>Let D = has the difficulty, + = positive screen.</p>
        <p>(a) Total probability:</p>
        <MathBlock math="P(+) = (0.90)(0.04) + (0.10)(0.96) = 0.036 + 0.096 = 0.132" />
        <p>(b) Bayes:</p>
        <MathBlock math="P(D \mid +) = \frac{0.036}{0.132} \approx 0.273" />
        <p>
          (c) Either use 0.273 as the new prior, or do both tests at once. Assuming the two results are independent given D:
        </p>
        <MathBlock math="P(D \mid ++) = \frac{(0.9)^2(0.04)}{(0.9)^2(0.04) + (0.1)^2(0.96)} = \frac{0.0324}{0.0420} \approx 0.771" />
        <p>
          (d) Base rate neglect (also called confusing the inverse): 0.90 is P(+ | D), not P(D | +). With only 4% affected, the 10%
          false-positive rate among the 96% unaffected produces more positives (0.096) than the true cases do (0.036).
        </p>
        <p>
          Meaning: one positive screen moves the probability from 4% to about 27%; a second, independent positive is what
          makes the difficulty likely. If the two runs share errors (not independent), the second positive is worth less.
        </p>
      </>
    ),
    answer: '(a) 0.132; (b) ≈ 0.273; (c) ≈ 0.771; (d) base rate neglect',
  },
  {
    id: 'ch2-p6',
    title: 'Auditing schools with and without replacement',
    level: 'exam',
    topic: 'Sampling with and without replacement',
    points: 10,
    statement: (
      <>
        <p>
          An auditor visits 3 schools chosen at random, without replacement, from a district of 10 schools, of which 4 run the
          tutoring program.
        </p>
        <ol className="list-[lower-alpha] list-inside space-y-1">
          <li>Find the probability that exactly 2 of the visited schools run the program.</li>
          <li>Find the probability that at least one visited school runs the program.</li>
          <li>Redo (b) if the auditor instead draws 3 times with replacement (the same school can be drawn twice).</li>
          <li>Explain why (b) and (c) differ, and which formula a student wrongly used if they got 0.784 for (b).</li>
        </ol>
      </>
    ),
    solution: (
      <>
        <p>
          (a) There are <MathBlock inline math="\binom{10}{3} = 120" /> equally likely sets of 3. Choose 2 of the 4 program schools
          and 1 of the 6 others:
        </p>
        <MathBlock math="P = \frac{\binom{4}{2}\binom{6}{1}}{\binom{10}{3}} = \frac{6 \times 6}{120} = 0.30" />
        <p>(b) Complement: no program school means all 3 come from the 6 others.</p>
        <MathBlock math="P(\ge 1) = 1 - \frac{\binom{6}{3}}{\binom{10}{3}} = 1 - \frac{20}{120} = \frac{5}{6} \approx 0.833" />
        <p>(c) With replacement each draw misses with probability 0.6, independently:</p>
        <MathBlock math="P(\ge 1) = 1 - (0.6)^3 = 1 - 0.216 = 0.784" />
        <p>
          (d) Without replacement, each school drawn from the &ldquo;other&rdquo; group leaves fewer of them, so missing every
          program school gets harder (20/120 = 0.167 instead of 0.216). A student who got 0.784 treated the draws as independent,
          the with-replacement formula. Classic mistake: ignoring that the sample space shrinks after each draw.
        </p>
        <p>Meaning: (a) is a hypergeometric probability, which the lecture flags for later; with a large population the two answers get close.</p>
      </>
    ),
    answer: '(a) 0.30; (b) 5/6 ≈ 0.833; (c) 0.784; (d) dependence of draws without replacement',
  },
  {
    id: 'ch2-p7',
    title: 'Complements, disjointness, and pairwise versus mutual independence',
    level: 'stretch',
    topic: 'Independence',
    points: 8,
    statement: (
      <ol className="list-[lower-alpha] list-inside space-y-1">
        <li>Prove that if A and B are independent, then Aᶜ and Bᶜ are independent.</li>
        <li>Prove that if A and B are disjoint with P(A) &gt; 0 and P(B) &gt; 0, they cannot be independent.</li>
        <li>Toss two fair coins. Let A = first coin heads, B = second coin heads, C = both coins show the same face. Show that each pair is independent but A, B, C are not mutually independent.</li>
      </ol>
    ),
    solution: (
      <>
        <p>(a) Use De Morgan, AᶜBᶜ = (A ∪ B)ᶜ, then inclusion-exclusion and independence:</p>
        <MathBlock math="P(A^cB^c) = 1 - P(A) - P(B) + P(A)P(B) = (1-P(A))(1-P(B)) = P(A^c)P(B^c)" />
        <p>(b) Disjoint means P(AB) = P(∅) = 0, but P(A)P(B) &gt; 0, so P(AB) ≠ P(A)P(B).</p>
        <p>
          (c) Four equally likely outcomes HH, HT, TH, TT. P(A) = P(B) = P(C) = 1/2. AB = {'{'}HH{'}'}, AC = {'{'}HH{'}'}, BC = {'{'}HH{'}'},
          each with probability 1/4 = (1/2)(1/2): pairwise independent. But ABC = {'{'}HH{'}'} has probability 1/4, while
          P(A)P(B)P(C) = 1/8. Not mutually independent: knowing A and B together fixes C.
        </p>
        <p>Meaning: for three or more events the product rule must hold for every subcollection, not just for pairs.</p>
      </>
    ),
    answer: '(a) P(AᶜBᶜ) = P(Aᶜ)P(Bᶜ); (b) 0 ≠ P(A)P(B); (c) pairwise products hold, but P(ABC) = 1/4 ≠ 1/8',
  },
]
