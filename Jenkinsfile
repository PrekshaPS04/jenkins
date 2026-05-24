pipeline {
    agent any

    stages {
        stage('Clone') {
            steps {
                git branch :'main' , url : 
            }
        }
        stage('Test') {
            steps {
                echo 'Testing..'
            }
        }
        stage('Deploy') {
            steps {
                echo 'Deploying....'
            }
        }
    }
}