import type { QuizQuestion, Flashcard, ConceptDefinition, FormulaEntry, CaseStudy } from '../types'
import { MathBlock } from '../../components/content/MathBlock'

export const quiz: QuizQuestion[] = [
  {
    id: 'ch4-q1',
    question: 'In the lecture’s sense, what is an application programming interface (API)?',
    options: [
      { id: 'a', text: 'A paper survey instrument used in the field' },
      { id: 'b', text: 'A set of rules that lets one program communicate with another, often offered by a website for data access' },
      { id: 'c', text: 'The approval a committee gives before research begins' },
      { id: 'd', text: 'A plan describing how data will be stored and shared' },
    ],
    correctId: 'b',
    explanation: 'An API is a program-to-program interface. Providers such as Google Maps offer APIs so that researchers and apps can request data in a structured way. Option a describes a survey, option c describes IRB approval, and option d describes a data management plan.',
  },
  {
    id: 'ch4-q2',
    question: 'A dataset you need is available, but only for a fee. According to the lecture, what is a sensible first step?',
    options: [
      { id: 'a', text: 'Scrape the data from the website anyway, since it is online' },
      { id: 'b', text: 'Ask your library whether it can purchase the data, or look into an agreement with the owner' },
      { id: 'c', text: 'Assume the data are free to use for research' },
      { id: 'd', text: 'Abandon the project because the data are not free' },
    ],
    correctId: 'b',
    explanation: 'The lecture notes that sometimes data are available but not free, and that the library may be able to buy them or you may need an agreement. Scraping does not remove the cost or the terms of use, and dropping the project is not required.',
  },
  {
    id: 'ch4-q3',
    question: 'Using the lecture’s pricing (first 2,500 queries per day free, then 1 USD per 2,000 queries), what does a team pay for 4,500 queries in one day?',
    options: [
      { id: 'a', text: '0 USD, because it is under the total' },
      { id: 'b', text: '1.00 USD, because 2,000 queries are billable' },
      { id: 'c', text: '2.50 USD, because 5,000 queries are billable' },
      { id: 'd', text: '4.50 USD, because every 1,000 queries cost 1 USD' },
    ],
    correctId: 'b',
    explanation: 'Only queries beyond the free 2,500 are charged: 4,500 − 2,500 = 2,000 billable queries, and at 1 USD per 2,000 that is 1.00 USD. Option a forgets the charge entirely, option c charges for all 4,500 queries at the wrong rate, and option d misreads the price.',
  },
  {
    id: 'ch4-q4',
    question: 'Why did the Delhi researchers query travel times every 20 minutes rather than retrieving historical travel times in one request?',
    options: [
      { id: 'a', text: 'Google prohibits any research use of its maps data' },
      { id: 'b', text: 'Travel times never change during the day, so repeated queries are needed for accuracy' },
      { id: 'c', text: 'The API does not give direct access to historical data, so the team built its own time series by recording answers over time' },
      { id: 'd', text: 'Repeated queries were required by the Odd-Even policy itself' },
    ],
    correctId: 'c',
    explanation: 'The lecture states there is no direct access to the historical data, and that the API returns predictions. Repeated, time-stamped queries let the team observe changes around the Odd-Even restriction. Option b is false because the lecture emphasizes that travel times reflect traffic conditions at different hours.',
  },
  {
    id: 'ch4-q5',
    question: 'A team has funding and a draft survey, and wants to start collecting responses next week. Which principle from the lecture best supports waiting until human subjects approval is obtained first?',
    options: [
      { id: 'a', text: 'Approval is only needed if the results will be published in a top journal' },
      { id: 'b', text: 'Review is unnecessary for any survey that is short and low risk, because it is always exempt without a determination' },
      { id: 'c', text: 'The people whose information is collected have interests the study must respect, so risks must be assessed and authorization obtained before data collection begins' },
      { id: 'd', text: 'The pilot must come after the full launch, so approval only matters for the pilot' },
    ],
    correctId: 'c',
    explanation: 'The lecture says that at MIT you must submit a form, follow deadlines, and get authorization before you start, and that a committee assesses risks and benefits. Option b is too strong: minimal-risk research may be exempt, but that status is decided through review. Option d reverses the lecture’s ordering, which places the pilot before implementation.',
  },
]

export const flashcards: Flashcard[] = [
  {
    front: 'Name three kinds of existing data sources a researcher should check before collecting data.',
    back: 'Data libraries and repositories (for example Data.gov, IPUMS, ICPSR, Harvard Dataverse), international household surveys (for example the Demographic and Health Surveys, World Bank data, LSMS, RAND), and replication data from randomized trials and AEA journals.',
    chapter: 'ch4',
  },
  {
    front: 'What is an API, and why is it useful for harvesting data?',
    back: 'An API (application programming interface) is a set of rules that lets one program communicate with another. Providers that offer APIs, such as Google Maps, let researchers request data programmatically in a predictable structure, which is usually easier and more reliable than extracting data from web pages.',
    chapter: 'ch4',
  },
  {
    front: 'What is web scraping, and when is it used?',
    back: 'Web scraping extracts information from web pages, whether from one page, a whole site, or repeatedly over time. It is used when a provider has no API, for example when collecting used-book prices at regular intervals from a bookseller website.',
    chapter: 'ch4',
  },
  {
    front: 'What pricing structure did the lecture give for the Google Maps API?',
    back: 'The first 2,500 queries per day are free, and after that the price is 1 USD per 2,000 queries. Pricing can change, so the current terms should be checked before a project is planned.',
    chapter: 'ch4',
  },
  {
    front: 'Why did the Delhi team query travel times every 20 minutes starting January 1, 2016?',
    back: 'The API did not give direct access to historical travel times, so the team repeatedly queried 93 routes across Delhi to build a time-stamped record. This let them observe travel times around the Odd-Even driving restriction.',
    chapter: 'ch4',
  },
  {
    front: 'What is a data management plan, and what questions does it answer?',
    back: 'A data management plan describes how you will keep collected data safe and whether you will share it. It is one of the steps in collecting your own data, and it comes before human subjects approval.',
    chapter: 'ch4',
  },
  {
    front: 'List the steps for collecting your own data, in the order the lecture gives them.',
    back: 'Obtain funding, prepare a data management plan, obtain human subjects approval, design the data collection instrument, pilot the instrument, and then implement the collection.',
    chapter: 'ch4',
  },
  {
    front: 'Under the US human subjects regulations, what is a human subject?',
    back: 'A living individual about whom an investigator obtains data through intervention or interaction with that individual, or identifiable private information. These definitions determine when a project falls under the regulations.',
    chapter: 'ch4',
  },
  {
    front: 'What are the three principles of the Belmont Report?',
    back: 'Respect for persons (respect autonomy and protect people with reduced autonomy), beneficence (maximize benefits and minimize harms), and justice (distribute the burdens and benefits of research equitably).',
    chapter: 'ch4',
  },
  {
    front: 'Why does the lecture describe the Tuskegee Syphilis Study?',
    back: 'It is a historical example of serious ethical failure. Impoverished men were studied for untreated syphilis from 1932 to 1972 without being told their diagnosis or offered effective treatment. It is a key reason modern rules require informed consent and review of research with people.',
    chapter: 'ch4',
  },
]

export const concepts: ConceptDefinition[] = [
  {
    id: 'web-scraping',
    displayName: 'Web Scraping',
    shortDefinition: 'Extracting data from web pages, either from a single page or repeatedly over time, when no API is available.',
    content: (
      <div className="space-y-2">
        <p>
          Web scraping means writing a program that downloads web pages and pulls out the pieces of
          information you need, such as prices, dates, or table entries, and stores them in a
          structured table. It can target one page, crawl a whole site, or run on a schedule to collect
          changes over time.
        </p>
        <p>
          Scraping is usually the fallback. If a provider offers an API, that is generally the better
          route, because the data arrive in a predictable structure.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch4',
    category: 'data',
  },
  {
    id: 'application-programming-interface',
    displayName: 'Application Programming Interface (API)',
    shortDefinition: 'A set of rules that lets one program request data or services from another program in a structured way.',
    content: (
      <div className="space-y-2">
        <p>
          An API is how a program talks to another program. Many websites offer APIs so that other
          software can request their data directly, rather than reading their web pages. Google Maps
          provides an API that returns travel times, including predictions that reflect traffic at
          different hours.
        </p>
        <p>
          APIs often have usage limits and prices. In the lecture’s example, the first 2,500 queries
          per day are free and each further 2,000 queries cost 1 USD, so the daily cost of{' '}
          <MathBlock inline math="N" /> queries is:
        </p>
        <MathBlock math="\text{Daily cost} = \frac{\max(0,\; N - 2500)}{2000} \text{ USD}" />
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch4',
    category: 'data',
  },
  {
    id: 'administrative-data',
    displayName: 'Administrative Data',
    shortDefinition: 'Records that government agencies and other organizations keep while running their programs, often with restricted access for confidentiality.',
    content: (
      <div className="space-y-2">
        <p>
          Administrative data are the byproduct of running a program or institution: school
          enrollment records, tax records, hospital records, and similar files. They can be very
          valuable for research because they cover entire populations over time.
        </p>
        <p>
          Because they often contain identifiable information, access is usually restricted. Researchers
          typically gain access through a partnership with the data owner, which brings data-security
          requirements and a human subjects review.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch4',
    category: 'data',
  },
  {
    id: 'data-management-plan',
    displayName: 'Data Management Plan',
    shortDefinition: 'A written plan describing how collected data will be kept safe during and after a project, and whether and how it will be shared.',
    content: (
      <div className="space-y-2">
        <p>
          A data management plan is a document prepared before collection begins. It answers two
          practical questions from the lecture: how will you keep the data safe, and will you share
          it? Funders and partners often expect one, and it helps you think about storage, access,
          and anonymization before you have sensitive data in hand.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch4',
    category: 'data',
  },
  {
    id: 'human-subjects-research',
    displayName: 'Human Subjects Research',
    shortDefinition: 'Systematic investigation designed to produce generalizable knowledge that involves living individuals through interaction, intervention, or identifiable private information.',
    content: (
      <div className="space-y-2">
        <p>
          Under the US regulations, research is a systematic investigation designed to develop or
          contribute to generalizable knowledge. A human subject is a living individual about whom an
          investigator obtains data through intervention or interaction, or identifiable private
          information.
        </p>
        <p>
          Projects that meet these definitions fall under the ethical rules that were built after
          serious abuses, such as the Tuskegee study, and they must go through review. The lecture notes
          that a company experimenting on its users is not bound by the same review unless its work is
          intended for publication.
        </p>
      </div>
    ),
    prerequisites: [],
    chapterOrigin: 'ch4',
    category: 'data',
  },
  {
    id: 'informed-consent',
    displayName: 'Informed Consent',
    shortDefinition: 'The process by which people are told about a study and agree to take part, as one requirement of respect for persons.',
    content: (
      <div className="space-y-2">
        <p>
          Informed consent is one of the requirements that follow from the principle of respect for
          persons. Participants should understand what the study involves and agree to take part.
          Research projects usually submit their consent forms for review, unless the review body grants
          a waiver.
        </p>
      </div>
    ),
    prerequisites: ['human-subjects-research'],
    chapterOrigin: 'ch4',
    category: 'experiments',
  },
  {
    id: 'irb-review',
    displayName: 'IRB Review',
    shortDefinition: 'Institutional oversight in which a committee assesses the risks and benefits of a research study with human subjects before it begins.',
    content: (
      <div className="space-y-2">
        <p>
          An Institutional Review Board (IRB) is the committee that reviews research involving human
          subjects. At MIT the relevant committee is COUHES. Researchers submit a description of the
          study, and the committee assesses risk to subjects and others, weighs it against benefits, and
          may request changes. Approval must be obtained before the study starts.
        </p>
      </div>
    ),
    prerequisites: ['human-subjects-research'],
    chapterOrigin: 'ch4',
    category: 'experiments',
  },
]

export const formulas: FormulaEntry[] = [
  {
    name: 'API Daily Query Cost (lecture pricing)',
    tex: '\\text{Daily cost} = \\frac{\\max(0,\\; N - 2500)}{2000} \\text{ USD}',
    chapter: 'Ch 4',
    note: 'N is the number of queries in one day. The lecture states 2,500 free queries per day and 1 USD per 2,000 queries after that. Prices may have changed.',
  },
  {
    name: 'Daily Query Volume for a Fixed Polling Interval',
    tex: 'Q_{\\text{day}} = R \\times \\frac{1440}{I}',
    chapter: 'Ch 4',
    note: 'R is the number of routes or items, I is the polling interval in minutes, and 1440 is the number of minutes in a day. Illustrative formula; the lecture used R = 93 routes and I = 20 minutes.',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Delhi Odd-Even Driving Restriction',
    chapter: 'Ch 4',
    summary: 'Delhi, one of the most polluted cities in the world, tried a driving restriction based on license-plate numbers, called Odd-Even, in January 1 to 15, 2016, and again in April. Researchers queried the Google Maps travel-time API every 20 minutes starting January 1, 2016, on 93 routes across the city. The input was an API key and a CSV file of departure and arrival coordinates, and the output was many CSV files of travel times, produced by a Python script that kept querying the API.',
    takeaway: 'When historical data are not directly available, repeated, time-stamped API queries can build the time series needed to study a policy. The design choices (frequency, routes, and timing) should follow from the research question.',
  },
  {
    title: 'Did the Internet Change the Price of Used Books?',
    chapter: 'Ch 4',
    summary: 'Ellison and Ellison asked whether the internet changed the price of used books. They compared the price of the same used book in physical stores and online, and collected prices at regular intervals from the AbeBooks website. The target output was a table with three columns: the title, the date, and the price, which could then be imported into R.',
    takeaway: 'Scraping prices repeatedly over time turns a public web listing into a dataset that can answer an economic question. The careful definition of the output table is as important as the scraping code.',
  },
]
