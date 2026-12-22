-- CreateTable
CREATE TABLE `customers` (
    `customer_id` INTEGER NOT NULL,
    `name` VARCHAR(50) NULL,
    `email` VARCHAR(100) NULL,
    `city` VARCHAR(50) NULL,
    `signup_date` DATE NULL,

    PRIMARY KEY (`customer_id` ASC)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employees` (
    `emp_id` INTEGER NOT NULL,
    `name` VARCHAR(50) NULL,
    `department` VARCHAR(50) NULL,
    `salary` DECIMAL(10, 2) NULL,
    `manager_id` INTEGER NULL,

    PRIMARY KEY (`emp_id` ASC)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `order_items` (
    `order_id` INTEGER NOT NULL,
    `product_id` INTEGER NOT NULL,
    `quantity` INTEGER NULL,
    `unit_price` DECIMAL(10, 2) NULL,

    PRIMARY KEY (`order_id` ASC, `product_id` ASC)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `orders` (
    `order_id` INTEGER NOT NULL,
    `customer_id` INTEGER NULL,
    `order_date` DATE NULL,
    `status` VARCHAR(20) NULL,

    PRIMARY KEY (`order_id` ASC)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `products` (
    `product_id` INTEGER NOT NULL,
    `name` VARCHAR(100) NULL,
    `category` VARCHAR(50) NULL,
    `price` DECIMAL(10, 2) NULL,
    `stock` INTEGER NULL,

    PRIMARY KEY (`product_id` ASC)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
