const task1 = Promise.resolve("Task 1 completed");

const task2 = Promise.reject("Task 2 failed");

const task3 = Promise.resolve("Task 3 completed");

Promise.allSettled([task1, task2, task3])
    .then(results => {

        results.forEach((result, index) => {

            console.log(
                "Task " + (index + 1),
                result.status
            );

        });

    });