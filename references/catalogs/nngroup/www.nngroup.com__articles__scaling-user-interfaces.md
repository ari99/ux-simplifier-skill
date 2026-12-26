# Source

https://www.nngroup.com/articles/scaling-user-interfaces

# Scaling User Interfaces: An Information-Processing Approach to Multi-Device Design

April 13, 2014 2014-04-13

Share

- Email article
- Share on LinkedIn
- Share on Twitter
Back in the middle of the 20th century, when Claude Shannon introduced his information theory , not only did he revolutionize the science of signal processing, but he also deeply influenced a cohort of other disciplines, starting from computer science and artificial intelligence, and ending with cognitive psychology. One of the ideas coming from information theory was that communication systems are made of modules connected through limited-capacity communication channels .

## In This Article:

- Human–Device Communication Channel
- Users’ Working Memory Limits the Capacity of the Communication Channel
- Screen Size Limits the Capacity of the Communication Channel
- Attention Limits the Capacity of the Communication Channel
- Mobile Design and the Limited Capacity of the Communication Channel
- The Simplicity Continuum
- Where Are We Headed?

## Human–Device Communication Channel

The basic concept in information theory is the communication system . A communication system comprises:

- Two modules : an information source and a destination.
- A communication channel that transmits information from the source to the destination.
The communication channel has a certain capacity that limits the amount of information that can be transmitted from source to destination. For instance, a network that connects 2 computers can be thought of as a communication system; the network bandwidth (which normally refers to the amount of data that can be transmitted between the 2 computers) is equivalent to the channel capacity. For example, if you have a 50 Mbps Internet connection, your computer can receive 50 million bits per second across the network (assuming everything is working at full speed) — that is the channel capacity.

While the clinical-sounding terminology describing these concepts may make them seem dated, nothing could be further from the truth. The idea of modules and channels is a powerful one and can and should be applied to the new art of mobile design.

When users interact with technology (a computer or a mobile device), they form a communication system with two modules (the user and the device) and a communication channel between them. The capacity of this channel is governed by the combined characteristics of the device and of the humans interacting with it. These characteristics include:

- The user’s working memory
- The amount of attention that the user is able to devote to the communication
- The size of the device screen
We will discuss each of these characteristics separately and we will see how each of them influences mobile design.

But before doing so, we need to stress that, unlike for computers connected by a physical network, when we talk about communication capacity in this article, we're not talking about the number of bits per second a person receives, because we're not interested in raw data. Rather, we want to know how much information the person has internalized from dealing with the data on the screen.

## Users’ Working Memory Limits the Capacity of the Communication Channel

If a person is listening to someone giving a lecture, he has to rely mostly on his memory to remember what the speaker refers to and to connect new information to either his background knowledge or to other ideas that the speaker may have introduced before. The working memory of the listener is heavily taxed (at least if he is paying attention): he has to remember part of the information presented before to make sense of the new concepts introduced later on. The working memory is a highly individual variable; different people may have different working-memory sizes. How much we can keep around in our working memory dictates the quality of comprehension. Good speakers know their audience and pace their speech to cater to both small and large working-memory capacities.

When browsing the web, users keep information about their current goal in their working memory. For instance, they will carry information such as “I am trying to plan a vacation in France for my family during the month of July”. They also use their working memory to store contextual information about the site, about the current page, and about the site’s interface. (The concept of working memory is closely related to that of cognitive load .) Thus, the capacity of the human–device communication channel is naturally limited by the user’s working memory. If the site or an application asks the user to learn too much new information (for instance, because the content presented is too complex or because the interaction is unique or unusual), often the user will reach an impasse where his working memory will not have that information anymore and he will need to go search for it. Sometimes the search may be very easy — for instance if what the user needs is right there, on the same page, in front of his eyes. In other situations, the user may need to navigate away from the current page (and thus incur a higher interaction cost ) to find the content necessary to solve his impasse.

(For much more on the impact of human-memory characteristics and limitations on UX design, see our full-day course on The Human Mind and Usability .)

## Screen Size Limits the Capacity of the Communication Channel

Each time a user does not understand content presented on a website, she can look around at the other information displayed in front of her. Obviously, the size of the screen limits how much information can be seen at once, before scrolling down or up or before navigating to a different page. Thus, in the human–device information system, the capacity of the communication channel is determined by the screen size. (As we will see later, the attention span and other individual variables may also influence the channel capacity.) The bigger the screen size, the larger the capacity of the communication channel between the human and the device. Once people have to take action and navigate to a different view (either by scrolling down the page or by switching pages altogether), users will incur (1) an interaction cost; and possibly (2) an extra memory load (either because they must remember what was on this page or because they must remember where else they may go to find the information that they need).

The smaller screen size is the main reason that mobile content is twice as difficult than desktop content : because the mobile screen is so much smaller, users must rely on their working memory to keep around information that exists on the page but is not visible in front of their eyes.

## Attention Limits the Capacity of the Communication Channel

Beside screen size, the other variable that influences the capacity of the communication channel is the amount of attention that users can devote to a device. The more portable a device, the more likely people are to use it pretty much everywhere, and also the more likely they are to be interrupted while using that device. The attention capacity with a portable device is very different than with a desktop computer. In fact, a paper published in Mobile HCI back in 2011 showed that the average session duration on mobile was 72 seconds . While it may be a few seconds more or less now, a mobile site or app basically has slightly more than a minute to help users get to where they need. (In contrast, the average session size on the desktop is about twice as long — 2.5 minutes.)

## Mobile Design and the Limited Capacity of the Communication Channel

Designing for different screen sizes needs to take into account the capacity of the communication channel. Designing for mobile is pretty much like passing a camel through the eye of a needle: it’s hard to do it through such a tiny channel. Different approaches to mobile design attempt to solve the problem in different ways, but they all need to be aware of the limited channel capacity.

Responsive design (in the most “purist” sense of the term, that insists that the identically same functionality and content will be available on all devices) solves the capacity problem by chopping up the site into cells on a fluid grid and rearranging those cells on the smaller screen in a way that takes into account the relative priorities of the cells. Basically, it delivers the same content piece by piece through a narrower communication channel. As a result, all the content is available on smaller screens. Remember, however, that the user inherently will have to work harder and keep more items in memory to get to a random piece of information on the site.

Some users may be willing to spend the time and effort, others will simply give up (or be forced to give up because of an interruption) if they don’t find what they need after a reasonable amount of time. Because responsive design linearizes the content (by reducing the dimensionality of the content grid, from n columns by m rows to n×m rows by 1 column, in the extreme case of designing for a smartphone), it requires users to go through the content sequentially before they reach any particular piece of information. Therefore, techniques that facilitate direct access are very important with responsive design: making sure that the navigation is easily accessible and contains pointers to all chunks of information that may be potentially relevant to a user.

(As an aside, the communication problem inherent in linearizing a web page is one of the main reasons for which users who are blind are slower than sighted users at using websites : hearing the information read out loud in a linear fashion by the screen reader is inherently less efficient than visual scanning of that same information on a screen. For users who are blind, the auditory channel is all they have, and designers can employ tricks like Skip navigation links to expedite use despite the limitations of sound. For sighted users, it behooves us to expedite their use even more by exploiting the strengths of vision.)

Websites that are specifically designed for mobile start from a different assumption. They do take into account the limited channel capacity and make assumptions about what the users may be interested in. They deliver to the channel: they presume that, since content that’s buried too deeply into a site or app will be hard to find anyway and unlikely to be used, they’d better not pay the price of information overload or long load times; hence they leave out functionality and information that is deemed mobile unworthy.

Mobile sites bet on knowing what’s important to the mobile user and trim the content and functionality to fit the narrow mobile channel. The challenge is: how well can designers guess what the user needs will be on mobile? Is it better to have information out there, even if buried in a long page, under the assumption that those who need that information will be motivated enough to find it despite the higher interaction cost? This is a call that must be made from case to case.

How about apps? Apps usually give up on passing the camel through the eye of the needle; they assume that in the fast mobile world users will not be bothered with a camel anyhow. Mobile apps (at least those who don’t simply enclose a mobile site in a native app ) invent a new creature altogether, better suited to the demands of the device. They usually are built around a few tasks that they often support creatively and fully.

## The Simplicity Continuum

When designing for mobile we often recommend simplicity. Simplicity means taking into account the capacity of the communication channel. A simple app or website is tailored to the channel capacity and does not make users work more than necessary to attain their goal. It takes into account:

- the user limitations (working-memory size and attention while using the device), and
- the device limitations (the screen size)
Designers sometimes misunderstand the concept of simplicity — they perceive it as static and independent on the device. We see tablet apps that are pretty much blown-up phone apps and we see systems such as Windows 8 ;trying to fit one design on both tablets and desktop.What’s simple and appropriate on a phone can be simply dumb on a tablet or on a desktop.

Not taking advantage of the channel size is bad because it makes users work unnecessarily (that is, interact more) to get to content that could have fit a single screen span. To continue our accessibility analogy, it's as if we forced everybody to have low vision and only see very little at a time.

Smartwatches are at the other end of the simplicity continuum. It would be simply ridiculous to show a desktop site on a 1.5 in ×1.5 in screen: nobody will be able to scroll through all the content available.

## Where Are We Headed?

It’s clear that we’re moving towards an interconnected world populated by a plethora of devices — from smart thermostats, smartwatches and smart glasses, smart phones, phablets, tablets, laptops, desktops, smart TVs, and smart tabletops. We need a unified theory for designing for the continuum of screen sizes. This theory cannot reduce all these systems to a single denominator; designing for smartwatches is not the same as designing for tablets, and designing for mobile is not the same as designing for the desktop. Although many of the principles may be the same, they get applied differently on different devices. We need more nuance. The information-processing approach takes into account the capacity of the communication channel between the user and the device and can provide a start point for scaling user interfaces.

More about the differences and similarities in designing for different devices is discussed in our class on Scaling User Interfaces .

### Reference

M. Bohmer, B. Hecht, J. Schoning, A. Kruger, G. Bauer. Falling asleep with Angry Birds, Facebook and Kindle — A large scale study on mobile application usage. Mobile HCI 2011 .

## Related Courses

- The Human Mind and Usability Use psychology to predict and explain how your customers think and act Interaction

#### The Human Mind and Usability

Use psychology to predict and explain how your customers think and act

Interaction

- Web Page UX Design Strategically combine content, visuals, and interactive components to design successful web pages Interaction

#### Web Page UX Design

Strategically combine content, visuals, and interactive components to design successful web pages

Interaction

## Related Topics

- Human Computer Interaction Human Computer Interaction
- Mobile & Tablet
- Web Usability
