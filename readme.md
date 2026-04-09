## Assignment 5: Web Analytics Dashboard

### CSV & PapaParse

A CSV file is a simple text file where each row is a line and values are separated by commas. It is easy for people and programs to read because it stores table data in plain text. PapaParse is a JavaScript library that takes a CSV file and converts it into a JavaScript object or array so the data can be used in a web page. When we set `dynamicTyping: true`, PapaParse tries to change strings that look like numbers into actual numbers and converts true/false text into booleans. This makes the data easier to calculate with because the values are stored in the correct type instead of just as text. For this assignment, I had issues with Papa parse not loading the CSV file, so I copied the CSV data to the script to bypass this technical issue.

### KPI Calculation

The `.reduce()` method in JavaScript takes an array and combines all of its items into a single result. It works by running a function for every element in the array, keeping a running total or value as it goes. For data rows, `.reduce()` is useful because it can add up numbers in each row and return the total sum in one step. Once we have the total, we can divide by the number of rows to get an average. That is why `.reduce()` is a good choice for summing and averaging data.

### Chart Types

I chose a bar chart for comparing values between sources because bar charts make it easy to see which source has the highest or lowest number. A doughnut chart is good for showing how a total is split into parts because each slice represents a portion of the whole. A line chart works well for showing trends over time or across an ordered set of values because it connects points and makes it easy to see increases or decreases. Each chart type fits a different question, and together they help tell the story of the data clearly.

### Real-World Reflection

The data shows which source performs best by looking at the main metrics side by side. One source stands out if it has consistently higher values in engagement, clicks, or sessions. I would recommend that the Metro Report editorial team focus on the source that is strongest in the most important metrics and consider improving or replacing the weaker channels. This helps make decisions based on which source drives the best results.
