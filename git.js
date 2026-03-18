# Create project folder
mkdir expense-tracker
cd expense-tracker

# Create a simple application file
echo "console.log('Expense Tracker CI Project');" > app.js

# Create Jenkins pipeline file
echo "pipeline {
    agent any

    stages {

        stage('Build') {
            steps {
                echo 'Building Expense Tracker project...'
            }
        }

        stage('Test') {
            steps {
                echo 'Testing Expense Tracker project...'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying Expense Tracker project...'
            }
        }

    }
}" > Jenkinsfile

# Initialize Git repository
git init

# Add files to repository
git add .

# Commit files
git commit -m "Initial commit for Expense Tracker CI project"