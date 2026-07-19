(function () {
    'use strict';

    /**
     * Root module declaration.
     * This is the ONLY file that should call angular.module('taskManagerApp', [...]).
     * Every other file retrieves it via angular.module('taskManagerApp') (getter syntax,
     * no second argument) to avoid accidental redefinition.
     */
    angular.module('taskManagerApp', []);

})();
