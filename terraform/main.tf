provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "real_estate_crm_backup" {
  bucket = "real-estate-crm-backup"
  acl    = "private"
}

resource "aws_dynamodb_table" "real_estate_crm_state" {
  name           = "real-estate-crm-state"
  billing_mode   = "PAY_PER_REQUEST"
  hash_key       = "LockID"

  attribute {
    name = "LockID"
    type = "S"
  }
}

resource "aws_eks_cluster" "real_estate_crm_cluster" {
  name     = "real-estate-crm-cluster"
  role_arn = aws_iam_role.eks_cluster.arn

  vpc_config {
    subnet_ids = aws_subnet.eks[*].id
  }
}