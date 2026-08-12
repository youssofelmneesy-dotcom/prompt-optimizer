import { PromptTemplate } from '../types';

export const categories = [
  'Coding',
  'Writing',
  'Research',
  'Marketing',
  'Data Analysis',
  'Business',
  'Education',
  'General'
] as const;

export const optimizationStyles = [
  'Professional',
  'Detailed',
  'Concise',
  'Creative',
  'Structured'
] as const;

export const promptTemplates: PromptTemplate[] = [
  {
    id: 'code-review',
    title: 'Code Review Request',
    category: 'Coding',
    description: 'Get a thorough code review with best practices and improvement suggestions.',
    template: `Review the following code and provide feedback on:
- Code quality and readability
- Potential bugs or edge cases
- Performance optimizations
- Security considerations
- Best practices and patterns

Code:
[paste your code here]`
  },
  {
    id: 'unit-test-gen',
    title: 'Unit Test Generator',
    category: 'Coding',
    description: 'Generate comprehensive unit tests for your functions or components.',
    template: `Generate unit tests for the following function/component.

Requirements:
- Cover all edge cases
- Include happy path and error scenarios
- Use [testing framework]
- Follow Arrange-Act-Assert pattern
- Mock external dependencies

Function/Component:
[paste your code here]`
  },
  {
    id: 'blog-post',
    title: 'Blog Post Writer',
    category: 'Writing',
    description: 'Generate a well-structured blog post on any topic.',
    template: `Write a blog post about [topic].

Requirements:
- Target audience: [audience]
- Tone: [tone]
- Length: [word count]
- Include: introduction, main sections with subheadings, conclusion
- Add a compelling title
- Include a call-to-action at the end
- Optimize for SEO with relevant keywords`
  },
  {
    id: 'research-summary',
    title: 'Research Summary',
    category: 'Research',
    description: 'Summarize research papers or articles with key findings.',
    template: `Summarize the following research/article and extract:
- Main thesis/argument
- Key findings and data points
- Methodology overview
- Limitations mentioned
- Implications for the field
- Suggested future research directions

Source:
[paste text or describe the research]`
  },
  {
    id: 'marketing-copy',
    title: 'Marketing Copy',
    category: 'Marketing',
    description: 'Create compelling marketing copy for products or services.',
    template: `Create marketing copy for [product/service].

Details:
- Target audience: [audience]
- Key benefits: [list benefits]
- Unique selling proposition: [USP]
- Tone: [professional/friendly/urgent]
- Format: [email/ad/social post/landing page]
- Include a clear call-to-action`
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis Plan',
    category: 'Data Analysis',
    description: 'Get a structured plan for analyzing your dataset.',
    template: `Create a data analysis plan for the following dataset/scenario.

Dataset description:
- Source: [source]
- Size: [rows/columns]
- Key variables: [list variables]
- Goal: [what you want to learn]

Please include:
- Data cleaning steps
- Exploratory analysis approach
- Statistical methods to apply
- Visualization recommendations
- Expected insights`
  },
  {
    id: 'business-proposal',
    title: 'Business Proposal',
    category: 'Business',
    description: 'Draft a professional business proposal.',
    template: `Draft a business proposal for [project/initiative].

Context:
- Company: [company name]
- Client/Stakeholder: [recipient]
- Objective: [goal]
- Budget range: [budget]
- Timeline: [timeline]

Include:
- Executive summary
- Problem statement
- Proposed solution
- Implementation plan
- Budget breakdown
- Expected ROI
- Risk assessment`
  },
  {
    id: 'lesson-plan',
    title: 'Lesson Plan',
    category: 'Education',
    description: 'Create a detailed lesson plan for any subject.',
    template: `Create a lesson plan for [subject/topic].

Details:
- Grade level: [level]
- Duration: [time]
- Learning objectives: [objectives]
- Prerequisites: [required knowledge]

Include:
- Learning objectives (SMART)
- Materials needed
- Opening activity (10 min)
- Main instruction (15 min)
- Guided practice (10 min)
- Independent practice (10 min)
- Assessment method
- Homework/extension activities`
  },
  {
    id: 'email-drafting',
    title: 'Professional Email',
    category: 'Business',
    description: 'Draft professional emails for any business situation.',
    template: `Draft a professional email for the following situation:

Context: [describe the situation]
Recipient: [who is receiving this]
Tone: [formal/semi-formal/friendly]
Key points to include:
- [point 1]
- [point 2]
- [point 3]

Desired outcome: [what response/action you want]`
  },
  {
    id: 'general-question',
    title: 'General Question',
    category: 'General',
    description: 'A well-structured template for asking any question.',
    template: `I need help with [topic/question].

Background:
[Provide relevant context about your situation]

What I have tried:
[Describe any attempts or research you've already done]

Specific requirements:
- [requirement 1]
- [requirement 2]

Constraints:
- [constraint 1]
- [constraint 2]

Please provide: [what kind of response you want]`
  }
];
