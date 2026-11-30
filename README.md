# Aaradhya Goyal Personal Portfolio

A simple student portfolio built with HTML, CSS, and JavaScript.

## Run the project
Extract the ZIP and open index.html in a browser. Keep style.css, script.js, and the assets folder next to it. No installation is required.

## Files
- index.html contains the photo, navigation, and five sections.
- style.css controls colours, spacing, and layout.
- script.js contains one function called checkForm.
- assets/aaradhya-goyal.jpg is the supplied portrait.

## JavaScript explained
1. onsubmit calls checkForm when the form is submitted.
2. getElementById selects an HTML element using its unique id.
3. value reads the text entered into a field.
4. trim() removes leading and trailing spaces.
5. var declares variables that store these values.
6. if checks whether any value is empty. || means OR.
7. textContent changes the feedback paragraph's text.
8. return false stops the normal submission and page reload.

HTML required attributes check empty fields. type="email" provides the browser's email-format validation. JavaScript also catches fields containing only spaces. This form demonstrates validation and shows feedback. It does not store or send messages. The separate email link opens the visitor's email app.

## Viva questions and short answers

What is your project?
A personal portfolio that presents my introduction, education, skills, projects, and contact details.

What is HTML?
HTML structures the page content.

What is CSS?
CSS controls the appearance of the page.

Where is JavaScript used?
In one function that checks the contact form and displays feedback.

What is a function?
A named block of code that runs when called.

What is a variable?
A variable stores a value, such as the visitor's name.

What does getElementById do?
It selects an element with the given id.

What does textContent do?
It reads or changes the text inside an element.

Why use return false?
To prevent the form's normal submission and stay on this page.

How do navigation links work?
A link such as href="#about" points to the section with id="about".

How does the website fit a phone screen?
The viewport tag and main content width of 90% help the layout fit. Navigation links wrap onto another line when needed.

Does the form send messages?
It checks inputs and displays feedback. Visitors use the separate email link to send a message.

Is this a static website?
Yes. It serves HTML, CSS, JavaScript, and an image without a backend or database.

What is GitHub?
A platform for hosting code and tracking its change history.

What is a repository?
A project containing files and their history.

What is a commit?
A recorded set of changes with a descriptive message.

How can S3 host this website?
Upload these files to an S3 bucket and configure static website hosting. Actual AWS hosting is a separate step.

Did you use AI?
I used AI to help build the site from my details and photo, and I am learning the code so I can explain and modify it.

## Upload to GitHub
Use your account itsAG7 and your personal-portfolio-website repository. Upload the contents of this extracted folder using Add file and Upload files. Keep index.html at the root and the photo inside assets. Replace the matching older files if already uploaded, then commit with a clear message.

Official guide https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
