pipeline {
    agent any

    stages {
        stage('Clone') {
            steps {
                git branch :'main' , url : 'https://github.com/PrekshaPS04/jenkins.git'
            }
        }
        stage('Install') {
            steps {
                bat 'npm install'
            }
        }
        stage('App Running') {
            steps {
                bat 'node app.js'
            }
        }
        stage('Testing') {
            steps {
                bat 'node test.js'
            }
        }
    }
}