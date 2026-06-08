#!/bin/bash

echo "======================================"
echo "Twitter Integration Test Runner"
echo "======================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if server is running
echo -e "${YELLOW}Checking if local server is running...${NC}"
if curl -s http://localhost:8000 > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Server is running${NC}"
else
    echo -e "${YELLOW}Starting local server...${NC}"
    python3 -m http.server 8000 &
    SERVER_PID=$!
    sleep 2
fi

# Run unit tests
echo -e "\n${YELLOW}Running Unit Tests...${NC}"
echo "Open tests/twitter-integration.test.html in your browser"
echo "URL: http://localhost:8000/tests/twitter-integration.test.html"

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo -e "\n${YELLOW}Installing dependencies...${NC}"
    npm install
fi

# Run E2E tests
echo -e "\n${YELLOW}Running E2E Tests with Cypress...${NC}"
npx cypress run --spec "cypress/e2e/twitter-visibility.cy.js"

# Check test results
if [ $? -eq 0 ]; then
    echo -e "\n${GREEN}✓ All tests passed!${NC}"
else
    echo -e "\n${RED}✗ Some tests failed${NC}"
    exit 1
fi

# Cleanup
if [ ! -z "$SERVER_PID" ]; then
    echo -e "\n${YELLOW}Stopping local server...${NC}"
    kill $SERVER_PID
fi

echo -e "\n${GREEN}Test run complete!${NC}"