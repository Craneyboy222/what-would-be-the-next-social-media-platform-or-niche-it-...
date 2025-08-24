provider "aws" {
  region = "us-west-2"
}

resource "aws_instance" "app" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"

  tags = {
    Name = "social-media-app-instance"
  }
}

resource "aws_s3_bucket" "app_bucket" {
  bucket = "social-media-app-bucket"
  acl    = "private"
}

resource "aws_rds_instance" "app_db" {
  allocated_storage    = 20
  storage_type         = "gp2"
  engine               = "postgres"
  instance_class       = "db.t2.micro"
  name                 = "socialmediadb"
  username             = "admin"
  password             = "securepassword"
  parameter_group_name = "default.postgres9.6"
}

resource "aws_security_group" "app_sg" {
  name        = "social-media-app-sg"
  description = "Allow inbound traffic"

  ingress {
    from_port   = 0
    to_port     = 65535
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}