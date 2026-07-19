(function () {
    'use strict';

    angular
        .module('taskManagerApp')
        .factory('taskStorageService', taskStorageService);

    /**
     * taskStorageService
     * Wraps window.localStorage so no other part of the app talks to it directly.
     * Keeping this as a separate service (rather than inline in the controller)
     * means the persistence strategy can be swapped for a backend API later
     * without touching controller logic.
     */
    function taskStorageService() {
        var STORAGE_KEY = 'taskManagerApp.tasks';

        var service = {
            getTasks: getTasks,
            saveTasks: saveTasks
        };

        return service;

        function getTasks() {
            var raw = window.localStorage.getItem(STORAGE_KEY);

            if (!raw) {
                return [];
            }

            try {
                return JSON.parse(raw);
            } catch (e) {
                // Corrupted or manually-edited storage should not crash the app.
                window.localStorage.removeItem(STORAGE_KEY);
                return [];
            }
        }

        function saveTasks(tasks) {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        }
    }

})();
