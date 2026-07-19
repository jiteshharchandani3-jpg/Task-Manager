(function () {
    'use strict';

    angular
        .module('taskManagerApp')
        .controller('TaskListController', TaskListController);

    TaskListController.$inject = ['taskStorageService'];

    /**
     * TaskListController
     * Bound to the view as `vm`. All bindable members are declared up top
     * (John Papa style guide - "public API up top") so the controller reads
     * like a table of contents.
     */
    function TaskListController(taskStorageService) {
        var vm = this;

        // Bindable state
        vm.tasks = [];
        vm.newTaskTitle = '';
        vm.currentFilter = 'all'; // 'all' | 'active' | 'completed'

        // Bindable methods
        vm.addTask = addTask;
        vm.removeTask = removeTask;
        vm.toggleComplete = toggleComplete;
        vm.setFilter = setFilter;
        vm.isFilterActive = isFilterActive;
        vm.filteredTasks = filteredTasks;
        vm.remainingCount = remainingCount;

        activate();

        // ---- implementation ----

        function activate() {
            vm.tasks = taskStorageService.getTasks();
        }

        function persist() {
            taskStorageService.saveTasks(vm.tasks);
        }

        function addTask() {
            var title = (vm.newTaskTitle || '').trim();

            // Defensive check: never trust the template alone for validation.
            if (!title) {
                return;
            }

            vm.tasks.push({
                id: generateId(),
                title: title,
                completed: false,
                createdAt: new Date().toISOString()
            });

            vm.newTaskTitle = '';
            persist();
        }

        function removeTask(task) {
            var index = vm.tasks.indexOf(task);
            if (index !== -1) {
                vm.tasks.splice(index, 1);
                persist();
            }
        }

        function toggleComplete(task) {
            task.completed = !task.completed;
            persist();
        }

        function setFilter(filterName) {
            vm.currentFilter = filterName;
        }

        function isFilterActive(filterName) {
            return vm.currentFilter === filterName;
        }

        function filteredTasks() {
            if (vm.currentFilter === 'active') {
                return vm.tasks.filter(function (task) {
                    return !task.completed;
                });
            }

            if (vm.currentFilter === 'completed') {
                return vm.tasks.filter(function (task) {
                    return task.completed;
                });
            }

            return vm.tasks;
        }

        function remainingCount() {
            return vm.tasks.filter(function (task) {
                return !task.completed;
            }).length;
        }

        function generateId() {
            return Date.now().toString(36) + Math.random().toString(36).substr(2, 6);
        }
    }

})();
