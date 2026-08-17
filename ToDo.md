# ToDos
1. Setup Playwright + VS Code
2. Understand locators and Inspector
3. Create basic tests
4. Implement Page Object Model
5. Add reusable fixtures
6. Add JSON/CSV test data
7. Implement authentication/storage state
8. Add API testing
9. Add environment support
10. Add parallel execution
11. Add retries, screenshots, videos and traces
12. Integrate with Git/Azure DevOps CI/CD
13. Add reporting and logging

# Recommended Locator strategy
1. Best: getByRole
page.getByRole('button', { name: 'Login' });
2. getByLabel
page.getByLabel('Username');
3. getByTestId
page.getByTestId('login-button');
4. getByText
page.getByText('Submit');
Avoid long XPath - /html/body/div[2]/div/div/div[4]/button
Prefer stable application-level locators.
For a professional framework, I strongly recommend asking developers to add:
data-testid
attributes for important automation controls.
