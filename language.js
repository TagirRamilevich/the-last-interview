const key = 'kariernik.interview.language';
const url = new URL(location.href);
let saved;
try {
  saved = localStorage.getItem(key);
} catch {}
export let lang =
  [url.searchParams.get('lang'), saved, navigator.language.split('-')[0]].find(
    (v) => v === 'ru' || v === 'en'
  ) || 'en';
const listeners = [];
export function onLanguage(render) {
  listeners.push(render);
  render();
}
export function changeLanguage(next) {
  lang = next;
  try {
    localStorage.setItem(key, lang);
  } catch {}
  const current = new URL(location.href);
  current.searchParams.set('lang', lang);
  history.replaceState(null, '', current.href);
  listeners.forEach((render) => render());
}
export function tr(text) {
  return lang === 'ru' ? (ru[text] ?? text) : text;
}
const ru = {
  'SQL • Screening': 'SQL • Отбор',
  'Which clause filters rows before grouping?':
    'Какая часть SQL-запроса отбирает строки до группировки?',
  'Which expression counts every row, including rows with NULLs?':
    'Как посчитать все строки, включая строки с NULL в поле salary?',
  'How do you check for missing salaries?':
    'Как найти строки, где зарплата не указана?',
  'WHERE runs before grouping. HAVING filters groups.':
    'WHERE отбирает строки до группировки, HAVING — уже готовые группы.',
  'COUNT(column) skips NULLs. COUNT(*) counts rows.':
    'COUNT(столбец) пропускает NULL, а COUNT(*) считает все строки.',
  'NULL means unknown. Test it with IS NULL.':
    'NULL означает неизвестное значение. Проверяй его через IS NULL.',
  'Python • Live coding': 'Python • Пишем код',
  'What does len(set([1, 1, 2])) return?': 'Что вернёт len(set([1, 1, 2]))?',
  'What does bool("False") return?': 'Что вернёт bool("False")?',
  'What does 7 // 2 return in Python 3?': 'Что вернёт 7 // 2 в Python 3?',
  'A set stores each distinct value once.':
    'Множество хранит каждое значение только один раз.',
  'Even the string "False" is non-empty.':
    'Строка "False" не пустая, поэтому результат — True.',
  'Double slash rounds the quotient down.':
    'Оператор // округляет частное вниз.',
  'Statistics • Compensation': 'Статистика • Зарплаты',
  'One executive gets a billion-dollar raise. Which measure of typical pay resists outliers?':
    'Директору подняли зарплату на миллиард. Какой показатель устойчивее к выбросам?',
  Median: 'Медиана',
  Mean: 'Среднее',
  'Every salary doubles. What happens to the variance of salaries?':
    'Всем удвоили зарплаты. Что случилось с дисперсией зарплат?',
  'It quadruples': 'Выросла в 4 раза',
  'It doubles': 'Выросла в 2 раза',
  'Which can be negative?': 'Какой показатель может быть отрицательным?',
  Correlation: 'Корреляция',
  'Standard deviation': 'Стандартное отклонение',
  'The median depends on the middle position.':
    'Медиану определяют значения в середине упорядоченного ряда.',
  'Variance scales by the square of the multiplier.':
    'Дисперсия умножается на квадрат коэффициента. Дважды два — четыре.',
  'Correlation ranges from −1 to 1. Spread is nonnegative.':
    'Корреляция лежит между −1 и 1. Стандартное отклонение не бывает меньше нуля.',
  'Probability • Background check': 'Вероятность • Проверка данных',
  'Two fair, independent coin flips. Chance of at least one head?':
    'Дважды бросаем честную монету. Какова вероятность хотя бы одного орла?',
  'Roll a fair die twice. Chance of two sixes?':
    'Дважды бросаем игральный кубик. Какова вероятность двух шестёрок?',
  'You survived 9 fair coin flips. Chance of heads on the next independent flip?':
    'Девять бросков позади. Какова вероятность орла при следующем броске честной монеты?',
  'Only tails twice fails. Subtract ¼ from 1.':
    'Не подходят только две решки. Вычти ¼ из единицы.',
  'Independent chances multiply. ⅙ × ⅙ = 1/36.':
    'Вероятности независимых событий перемножаем. ⅙ × ⅙ = 1/36.',
  'Independent flips have no memory.': 'Монета не помнит прошлых бросков.',
  'SQL • Missing employees': 'SQL • Пропавшие сотрудники',
  'Keep every applicant, even those without offers. Applicants are on the left.':
    'Как сохранить всех кандидатов, даже без оффера? Кандидаты в левой таблице.',
  'Which function gives tied scores the same rank without gaps?':
    'Какая функция даёт равным баллам одинаковый ранг без пропусков в нумерации?',
  'Which combines two query results and keeps duplicate rows?':
    'Как объединить результаты двух запросов и сохранить дубликаты?',
  'LEFT JOIN keeps unmatched left rows.':
    'LEFT JOIN сохраняет все строки левой таблицы, даже без совпадений.',
  'DENSE_RANK skips no numbers after ties.':
    'После одинаковых рангов DENSE_RANK даёт следующий номер без пропусков.',
  'UNION removes duplicates. ALL preserves them.':
    'UNION убирает дубликаты, UNION ALL оставляет их.',
  'Experiments • Final round': 'Эксперименты • Финал',
  'With everything else fixed, how many observations do you need to halve the standard error of an IID mean?':
    'Во сколько раз увеличить независимую однородную выборку, чтобы вдвое снизить стандартную ошибку среднего?',
  '4× as many': 'В 4 раза',
  '2× as many': 'В 2 раза',
  'You run 20 independent tests at 5%. All nulls are true. Expected false positives?':
    '20 независимых тестов при уровне значимости 5%. Все нулевые гипотезы верны. Сколько ложных срабатываний ожидаем?',
  'Conversion rose from 2% to 3%. What is the relative lift?':
    'Конверсия выросла с 2% до 3%. Какой относительный прирост?',
  'Standard error falls as 1 / √n.':
    'Стандартная ошибка убывает пропорционально 1 / √n.',
  '20 × 0.05 gives one expected false positive.':
    '20 × 0,05 = 1. В среднем одно ложное срабатывание.',
  'Divide the 1-point increase by the original 2%.':
    'Прирост в 1 процентный пункт делим на исходные 2%. Получаем 50%.',
  '01   /   Salary expectations': '01   /   Зарплатные ожидания',
  '“What would it take to get you here?”':
    '«За сколько вы готовы к нам выйти?»',
  'Drag the salary up. Watch her smile.':
    'Подними зарплату. Смотри, как она улыбается.',
  'SUBMIT EXPECTATIONS   →': 'НАЗВАТЬ СУММУ   →',
  'Asked for a market salary.': 'Запросил зарплату по рынку.',
  '“We love ambitious people.”\nThe technical round just got shorter.':
    '«Любим амбициозных».\nВремени на технический этап стало меньше.',
  '“Great. That’s within our range.”\nThe range is confidential.':
    '«Отлично, вы в нашей вилке».\nВилка засекречена.',
  'She stopped blinking. Expect less time to answer.':
    'Она перестала моргать. На ответы будет меньше времени.',
  'Higher offers mean less time in the next round.':
    'Чем выше запрос, тем меньше времени на следующем этапе.',
  'He moves while you read. Hold the light bar to push him back.':
    'Пока читаешь, он приближается. Зажми фонарь, чтобы отогнать его.',
  'One more. The light hides the question, so remember it.':
    'Ещё один вопрос. Запомни его, пока фонарь выключен.',
  'Moved the CTO three meters closer.': 'Техдиректор стал на три метра ближе.',
  'The CTO caught me reading the docs.':
    'Техдиректор застал меня за чтением документации.',
  '“We’ll keep your résumé on file.”': '«Мы оставим ваше резюме в базе».',
  'On file forever.': 'В базе навсегда.',
  'The CTO has added you to the candidate database. Literally.':
    'Техдиректор внёс тебя в базу кандидатов. Буквально.',
  '03   /   Culture fit': '03   /   Корпоративная культура',
  '“We’re like a family here.”': '«Мы тут как одна большая семья».',
  'That’s you in the photo. Remember your badge number.':
    'На фото уже есть ты. Запомни номер пропуска.',
  'Join the family': 'Стать частью семьи',
  'Take the photo': 'Забрать фото',
  'Let HR adopt me.': 'Теперь HR — моя семья.',
  'Your weekends have been added to the family calendar.':
    'Твои выходные добавили в семейный календарь.',
  'KARIERNIK   /   I saved the photo.\nYour badge number might open the service lift.':
    'КАРЬЕРНИК   /   Фото у меня.\nНомер пропуска может подойти к служебному лифту.',
  '04   /   Take-home assignment': '04   /   Тестовое задание',
  '“It should only take 30 minutes.”': '«Тут работы на полчаса».',
  'Stop the print job. Hit the green zone three times.':
    'Останови принтер. Трижды нажми отмену в зелёной зоне.',
  'Agreed to unpaid overtime.': 'Согласился на бесплатные переработки.',
  'PRINT CANCELLED\nYour invoice for toner is on its way.':
    'ПЕЧАТЬ ОТМЕНЕНА\nСчёт за картридж уже в пути.',
  'KARIERNIK   /   I pulled the plug.\nThey’re billing you for the printer.':
    'КАРЬЕРНИК   /   Выдернул вилку из розетки.\nПринтер вычтут из твоей зарплаты.',
  '05   /   Final round': '05   /   Финальный этап',
  '“Where do you see yourself in five years?”':
    '«Кем вы видите себя через пять лет?»',
  'All seven of them asked at once. I count seven interviewers. One job.':
    'Все семеро спросили хором. А вакансия всего одна.',
  'In your chair': 'На вашем месте',
  'Somewhere with windows': 'В кабинете с окнами',
  'Applied to replace my interviewer.': 'Замахнулся на место интервьюера.',
  '“Excellent.”\nThe panel leans in.': '«Отлично».\nКомиссия подаётся вперёд.',
  '“We have Windows. Version 95.”': '«Окна есть. Windows 95».',
  '05   /   Final round, continued': '05   /   Финал продолжается',
  '“One last thing. Revenue fell. Can you make the chart go up?”':
    '«Последний вопрос. Выручка упала. Сделаете так, чтобы график рос?»',
  'Your future self sent me a message. It just says “check the axes”.':
    'Сообщение от тебя из будущего. Всего два слова. «Проверь оси».',
  'Flip the axis': 'Перевернуть ось',
  'Show the decline': 'Показать спад',
  'Manipulated the quarterly results.': 'Приукрасил квартальный отчёт.',
  '“Management material.”\nYour salary now includes a $10,000 bonus.':
    '«Сразу видно будущего руководителя».\nК зарплате добавили премию $10 000.',
  '“We respect honesty.”\nSix of them stop smiling.':
    '«Мы ценим честность».\nШестеро перестают улыбаться.',
  '06   /   Private & confidential': '06   /   Конфиденциально',
  '“We’ve made our decision.”': '«Мы приняли решение».',
  'I’ve seen this envelope before. Don’t sign anything yet.':
    'Я уже видел этот конверт. Пока ничего не подписывай.',
  'OPEN THE OFFER': 'ОТКРЫТЬ ОФФЕР',
  'HR   /   Please read the fine print.': 'HR   /   Прочтите мелкий шрифт.',
  '06   /   Final round, again': '06   /   И снова финал',
  '“Congratulations. You’re through to the next round.”':
    '«Поздравляем! Вы вышли в следующий этап».',
  'RUN. I’ve got the photo. Use the service lift.':
    'БЕГИ. Фото у меня. К служебному лифту!',
  'RUN. The service lift needs your three-digit badge number.':
    'БЕГИ. Для служебного лифта нужны три цифры с пропуска.',
  'Accept another round': 'Ещё один этап',
  'Service lift →': 'Служебный лифт →',
  'Accepted another final round.': 'Согласился ещё на один финал.',
  'ROUND 01   /   SALARY EXPECTATIONS\n“Have we met before?”':
    'ЭТАП 01   /   ЗАРПЛАТНЫЕ ОЖИДАНИЯ\n«Мы с вами раньше не встречались?»',
  'Employee of the month.': 'Сотрудник месяца.',
  'The elevator opened on the same floor. Your picture is already on the wall.':
    'Лифт открылся на том же этаже. Твоё фото уже висит на стене.',
  'KARIERNIK   /   Doors closing.\nYou made it out.':
    'КАРЬЕРНИК   /   Двери закрываются.\nТы на свободе.',
  'You got out.': 'Побег удался.',
  'You solved both questions and escaped before onboarding.':
    'Оба ответа верные. Удалось сбежать до вводного инструктажа.',
  'You escaped with your weekends intact. Let’s work on that technical round.':
    'Выходные удалось спасти. Теперь подтянем техническую часть.',
  'Used the wrong badge.': 'Ввёл чужой номер пропуска.',
  'ACCESS DENIED\n“Welcome back.”': 'ДОСТУП ЗАКРЫТ\n«С возвращением».',
  'Back on payroll.': 'Снова в штате.',
  'SERVICE LIFT   /   Access code': 'СЛУЖЕБНЫЙ ЛИФТ   /   Код доступа',
  'Enter your employee number.': 'Введите номер пропуска.',
  'The number was on the family photo.': 'Номер был на семейной фотографии.',
  'Salary requested': 'Запрос по зарплате',
  'Sanity left': 'Здравый рассудок',
  'Red flags': 'Красные флаги',
  'Technical round': 'Технический этап',
  'No concessions to HR.': 'Ни одной уступки HR.',
  'Coffee break.': 'Кофе-брейк.',
  'HR can wait.': 'HR подождёт.',
  'HUMAN RESOURCES': 'ОТДЕЛ КАДРОВ',
  'FINAL ROUND': 'ФИНАЛ',
  '↑ YOU': '↑ ТЫ',
  'TASK  /  1 OF ∞': 'ЛИСТ 1 ИЗ ∞',
  'UNPAID TASK': 'БЕСПЛАТНО',
  'PRIVATE  /  HR': 'ЛИЧНО  /  HR',
  OFFER: 'ОФФЕР',
  CONGRATULATIONS: 'ПОЗДРАВЛЯЕМ!',
  'You have advanced to': 'Вы вышли в',
  'THE NEXT ROUND.': 'СЛЕДУЮЩИЙ ЭТАП.',
  'REVENUE   /   Q1 – Q4': 'ВЫРУЧКА   /   I – IV КВ.',
  '> connecting to production…': '> подключение к продакшену…',
  '> 1 observer connected': '> наблюдателей — 1',
  '> camera: ON': '> камера включена',
  EXIT: 'ВЫХОД',
  TECH: 'ТЕХЭТАП',
  CULTURE: 'КУЛЬТУРА',
  TASK: 'ТЕСТОВОЕ',
  PANEL: 'КОМИССИЯ',
};
