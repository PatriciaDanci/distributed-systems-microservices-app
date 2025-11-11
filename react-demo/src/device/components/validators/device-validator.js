const minLengthValidator = (value, minLength) => {
    return value && value.length >= minLength;
};

const requiredValidator = (value) => {
    return value && value.trim() !== '';
};

const numberValidator = (value) => {
    return !isNaN(value) && value >= 0;
};

const validate = (value, rules) => {
    let isValid = true;

    for (let rule in rules) {
        switch (rule) {
            case 'minLength':
                isValid = isValid && minLengthValidator(value, rules[rule]);
                break;
            case 'isRequired':
                isValid = isValid && requiredValidator(value);
                break;
            case 'isNumber':
                isValid = isValid && numberValidator(value);
                break;
            default:
                isValid = true;
        }
    }
    return isValid;
};

export default validate;
