import './styles.scss';

const eyeInner = document.getElementsByClassName('eye-inner')[0] as HTMLDivElement | null;

function closeEye(): void {
    setTimeout(() => {
        if(eyeInner) {
            eyeInner.classList.add('eye-inner-close');
            openEye();
        }
    }, 3000);   
}

function showObject(): void {
    const object = document.getElementsByClassName('wrapper')[0] as HTMLDivElement | null;
    setTimeout(() => {
        if(object) {
            object.classList.add('wrapper-visible');
            closeEye();
        }
    }, 500);
}

function openEye(): void {
    setTimeout(() => {
        if(eyeInner) {
            eyeInner.classList.remove('eye-inner-close');
        }
    }, 300);
}

showObject();
